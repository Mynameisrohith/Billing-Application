package com.sudo.service.impl;

import com.sudo.entity.OrderEntity;
import com.sudo.entity.OrderItemEntity;
import com.sudo.io.*;
import com.sudo.repository.OrderEntityRepository;
import com.sudo.service.OrderService;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderEntityRepository orderRepo;

    // ---------------- CREATE ORDER ----------------
    @Override
    public OrderResponse createOrder(OrderRequest request) {

        OrderEntity order = convertToOrderEntity(request);

        PaymentDetails paymentDetails = new PaymentDetails();
        paymentDetails.setStatus(
                order.getPaymentMethod() == PaymentMethod.CASH
                        ? PaymentDetails.PaymentStatus.COMPLETED
                        : PaymentDetails.PaymentStatus.PENDING);
        order.setPaymentDetails(paymentDetails);

        List<OrderItemEntity> items = request.getCartItems()
                .stream()
                .map(this::convertToOrderItemEntity)
                .collect(Collectors.toList());

        order.setItems(items);
        order = orderRepo.save(order);

        return convertToResponse(order);
    }

    // ---------------- DELETE ORDER ----------------
    @Override
    public void deleteOrder(String orderId) {
        OrderEntity order = orderRepo.findByOrderId(orderId)
                .orElseThrow(() -> new EntityNotFoundException("Order not found: " + orderId));
        orderRepo.delete(order);
    }

    // ---------------- LATEST ORDERS ----------------
    @Override
    public List<OrderResponse> getLatestOrder() {
        return orderRepo.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    // ---------------- PAYMENT VERIFICATION ----------------
    @Override
    public OrderResponse verifyPayment(PaymentVerificationRequest request) {

        OrderEntity order = orderRepo.findByOrderId(request.getOrderId())
                .orElseThrow(() -> new EntityNotFoundException("Order not found"));

        if (!verifyRazorpaySignature(
                request.getRazorpayOrderId(),
                request.getRazorpayPaymentId(),
                request.getRazorpaySignature())) {
            throw new RuntimeException("Payment verification failed");
        }

        PaymentDetails details = order.getPaymentDetails();
        details.setRazorpayOrderId(request.getRazorpayOrderId());
        details.setRazorpayPaymentId(request.getRazorpayPaymentId());
        details.setRazorpaySignature(request.getRazorpaySignature());
        details.setStatus(PaymentDetails.PaymentStatus.COMPLETED);

        order = orderRepo.save(order);
        return convertToResponse(order);
    }

    // ---------------- DASHBOARD : TODAY SALES ----------------
    @Override
    public BigDecimal sumSalesByDate(LocalDate date) {

        LocalDateTime start = date.atStartOfDay();
        LocalDateTime end = date.plusDays(1).atStartOfDay();

        return Optional.ofNullable(
                orderRepo.sumSalesBetween(start, end)).orElse(BigDecimal.ZERO);
    }

    // ---------------- DASHBOARD : TODAY ORDER COUNT ----------------
    @Override
    public Long countByOrderDate(LocalDate date) {

        LocalDateTime start = date.atStartOfDay();
        LocalDateTime end = date.plusDays(1).atStartOfDay();

        return Optional.ofNullable(
                orderRepo.countOrdersBetween(start, end)).orElse(0L);
    }

    // ---------------- RECENT ORDERS (LIMIT 5) ----------------
    @Override
    public List<OrderResponse> findRecentOrders() {
        return orderRepo.findRecentOrders(PageRequest.of(0, 5))
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    // ---------------- HELPER METHODS ----------------

    private boolean verifyRazorpaySignature(
            String razorpayOrderId,
            String razorpayPaymentId,
            String razorpaySignature) {
        // TODO: Implement actual Razorpay signature verification
        return true;
    }

    private OrderEntity convertToOrderEntity(OrderRequest request) {
        return OrderEntity.builder()
                .customerName(request.getCustomerName())
                .phoneNumber(request.getPhoneNumber())
                .subTotal(request.getSubTotal())
                .tax(request.getTax())
                .grandTotal(request.getGrandTotal())
                .paymentMethod(PaymentMethod.valueOf(request.getPaymentMethod()))
                .build();
    }

    private OrderResponse convertToResponse(OrderEntity order) {
        return OrderResponse.builder()
                .orderId(order.getOrderId())
                .customerName(order.getCustomerName())
                .phoneNumber(order.getPhoneNumber())
                .subtotal(order.getSubTotal())
                .tax(order.getTax())
                .grandTotal(order.getGrandTotal())
                .paymentMethod(order.getPaymentMethod())
                .paymentDetails(order.getPaymentDetails())
                .createdAt(order.getCreatedAt())
                .items(order.getItems()
                        .stream()
                        .map(this::convertToItemResponse)
                        .collect(Collectors.toList()))
                .build();
    }

    private OrderItemEntity convertToOrderItemEntity(OrderRequest.OrderItemRequest item) {
        return OrderItemEntity.builder()
                .itemId(item.getItemId())
                .name(item.getName())
                .price(item.getPrice())
                .quantity(item.getQuantity())
                .build();
    }

    private OrderResponse.OrderItemResponse convertToItemResponse(OrderItemEntity item) {
        return OrderResponse.OrderItemResponse.builder()
                .itemId(item.getItemId())
                .name(item.getName())
                .price(item.getPrice())
                .quantity(item.getQuantity())
                .build();
    }
}
