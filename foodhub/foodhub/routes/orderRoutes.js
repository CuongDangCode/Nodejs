const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

// Yêu cầu đăng nhập
router.use(authenticate);

// Chỉ admin mới truy cập được
router.get("/", authorize("admin"), orderController.getAllOrders);
// Chỉ admin mới cập nhật trạng thái đơn hàng
router.patch(
  "/:orderId/status",
  authorize("admin"),
  orderController.updateOrderStatus
);

// Chỉ khách hàng mới tạo đơn hàng
router.post("/", authorize("customer"), orderController.createOrder);
// Chỉ khách hàng mới xem lịch sử đơn hàng của mình
router.get(
  "/my-history",
  authorize("customer"),
  orderController.getMyOrderHistory
);

module.exports = router;
