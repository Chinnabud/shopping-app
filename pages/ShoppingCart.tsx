import { View, Text, ScrollView, TouchableOpacity, Image, StatusBar } from "react-native";
import React from "react";
import { products } from "../data/items";

const ShoppingCart = () => {
  const cartItems = products.slice(0, 3);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <View className="flex-1 bg-gradient-to-b from-gray-50 to-white">
      <StatusBar barStyle="light-content" backgroundColor="#8b5cf6" />

      {/* Cart Header Info with Gradient */}
      <View className="glass-header px-5 py-4">
        <View className="flex-row items-center justify-between">
          <Text className="text-white text-lg">
            🛒 มี <Text className="font-bold">{cartItems.length}</Text> รายการ
          </Text>
          <TouchableOpacity>
            <Text className="text-purple-100 text-sm">✏️ แก้ไข</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        className="flex-1 px-4 pt-4"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 200 }}
      >
        {/* Cart Items with Premium Cards */}
        {cartItems.map((p, index) => (
          <View
            key={p.id}
            className="glass-card rounded-3xl shadow-lg mb-4 overflow-hidden"
          >
            <View className="flex-row p-4">
              {/* Product Image with Badge */}
              <View className="relative">
                <Image
                  source={{ uri: p.image }}
                  style={{ width: 100, height: 100 }}
                  className="rounded-2xl"
                  resizeMode="cover"
                />
                <View className="absolute -top-1 -left-1 gradient-primary w-7 h-7 rounded-full items-center justify-center shadow-md">
                  <Text className="text-white text-xs font-bold">{index + 1}</Text>
                </View>
              </View>

              {/* Product Info */}
              <View className="flex-1 ml-4 justify-between">
                <View>
                  <Text
                    className="text-gray-800 font-bold text-base mb-1"
                    numberOfLines={2}
                  >
                    {p.name}
                  </Text>
                  <View className="flex-row items-center gap-2">
                    <View className="bg-purple-100 px-2 py-1 rounded-lg">
                      <Text className="text-purple-700 text-xs font-bold">🚚 ส่งฟรี</Text>
                    </View>
                  </View>
                </View>

                <View className="flex-row items-center justify-between mt-3">
                  <Text className="text-purple-600 font-bold text-xl">
                    ฿{p.price.toLocaleString()}
                  </Text>

                  {/* Quantity Control with Purple Theme */}
                  <View className="flex-row items-center bg-purple-50 rounded-xl border border-purple-200">
                    <TouchableOpacity className="px-3 py-2">
                      <Text className="text-purple-500 font-bold">−</Text>
                    </TouchableOpacity>
                    <Text className="text-purple-800 font-bold px-2">1</Text>
                    <TouchableOpacity className="px-3 py-2">
                      <Text className="text-purple-600 font-bold">+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>

            {/* Delete Button */}
            <TouchableOpacity className="bg-pink-50 py-2.5 items-center border-t border-pink-100">
              <Text className="text-pink-600 font-bold text-sm">🗑️ ลบออกจากตะกร้า</Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* Coupon Section with Gradient */}
        <View className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-3xl shadow-md p-4 mb-4 border border-purple-200">
          <TouchableOpacity className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Text className="text-3xl mr-3">🎟️</Text>
              <Text className="text-purple-800 font-bold">ใช้คูปองส่วนลด</Text>
            </View>
            <Text className="text-purple-400 text-xl">›</Text>
          </TouchableOpacity>
        </View>

        {/* Price Summary with Premium Design */}
        <View className="glass-card rounded-3xl shadow-lg p-6 border border-purple-100">
          <Text className="text-lg font-bold text-gray-800 mb-4">💰 สรุปคำสั่งซื้อ</Text>

          <View className="flex-row justify-between mb-3">
            <Text className="text-gray-600">ราคาสินค้า ({cartItems.length} รายการ)</Text>
            <Text className="text-gray-800 font-bold">฿{subtotal.toLocaleString()}</Text>
          </View>

          <View className="flex-row justify-between mb-3">
            <Text className="text-gray-600">ค่าจัดส่ง</Text>
            <Text className="text-purple-600 font-bold">ฟรี 🎉</Text>
          </View>

          <View className="h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent my-4" />

          <View className="flex-row justify-between">
            <Text className="text-gray-800 font-bold text-lg">ยอดรวมทั้งหมด</Text>
            <Text className="text-purple-600 font-bold text-2xl">฿{total.toLocaleString()}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Checkout Bar with Premium Design */}
      <View className="absolute bottom-0 left-0 right-0 bg-white px-5 py-4 border-t border-purple-100 shadow-2xl">
        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-gray-600">💳 ยอดชำระเงิน</Text>
          <Text className="text-purple-600 font-bold text-2xl">฿{total.toLocaleString()}</Text>
        </View>
        <TouchableOpacity
          onPress={() => alert("กำลังดำเนินการสั่งซื้อ...")}
          className="gradient-primary rounded-2xl py-4 items-center shadow-xl"
          activeOpacity={0.8}
        >
          <Text className="text-white font-bold text-lg">🛍️ สั่งซื้อเลย ({cartItems.length} รายการ)</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ShoppingCart;
