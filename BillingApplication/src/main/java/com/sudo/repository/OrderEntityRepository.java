package com.sudo.repository;

import com.sudo.entity.OrderEntity;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface OrderEntityRepository extends JpaRepository<OrderEntity, Long> {

    Optional<OrderEntity> findByOrderId(String orderId);

    List<OrderEntity> findAllByOrderByCreatedAtDesc();

    // ✅ Recent Orders (Dashboard)
    @Query("""
                select o from OrderEntity o
                order by o.createdAt desc
            """)
    List<OrderEntity> findRecentOrders(Pageable pageable);

    // ✅ Today's Sales (DB independent)
    @Query("""
                select sum(o.grandTotal)
                from OrderEntity o
                where o.createdAt >= :start
                  and o.createdAt < :end
            """)
    BigDecimal sumSalesBetween(
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end);

    // ✅ Today's Order Count (DB independent)
    @Query("""
                select count(o.id)
                from OrderEntity o
                where o.createdAt >= :start
                  and o.createdAt < :end
            """)
    Long countOrdersBetween(
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end);
}
