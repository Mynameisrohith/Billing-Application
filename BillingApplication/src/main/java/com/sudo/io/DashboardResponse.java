package com.sudo.io;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class DashboardResponse {
    public DashboardResponse(double d, long todayOrderCount2, List<OrderResponse> recentOrders2) {
        //TODO Auto-generated constructor stub
    }
    private BigDecimal todaySales;
    private Long todayOrderCount;
    private List<OrderResponse> recentOrders;

}
