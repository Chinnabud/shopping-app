import { View, Text, Image, TouchableOpacity, ScrollView, StatusBar } from "react-native";
import React from "react";

const Profile = () => {
  const menuItems = [
    { icon: "📦", label: "คำสั่งซื้อของฉัน", badge: "3" },
    { icon: "❤️", label: "สินค้าที่ถูกใจ", badge: "12" },
    { icon: "🎫", label: "คูปองของฉัน", badge: "5" },
    { icon: "📍", label: "ที่อยู่จัดส่ง", badge: null },
    { icon: "💳", label: "วิธีการชำระเงิน", badge: null },
    { icon: "⚙️", label: "ตั้งค่า", badge: null },
    { icon: "❓", label: "ช่วยเหลือ", badge: null },
  ];

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar barStyle="light-content" backgroundColor="#8b5cf6" />

      {/* Profile Header with Gradient */}
      <View className="glass-header px-5 pt-4 pb-20">
        <View className="flex-row items-center justify-between mb-4">
          <View>
            <Text className="text-purple-100 text-sm">สวัสดี 👋</Text>
            <Text className="text-white text-2xl font-bold">Chinabud Thanakit</Text>
          </View>
          <TouchableOpacity className="bg-white/20 p-3 rounded-xl shadow-md">
            <Text className="text-white text-xl">🔔</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        className="flex-1 px-4 -mt-16"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Profile Card with Glass Effect */}
        <View className="glass-card rounded-3xl shadow-2xl p-6 mb-6">
          <View className="items-center">
            <View className="relative">
              <Image
                className="w-28 h-28 rounded-full"
                style={{ borderWidth: 4, borderColor: '#e9d5ff' }}
                source={{
                  uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrfjeMW0d9Wo__gZeUjFU9_qboZ_TKocPg&s",
                }}
              />
              <View className="absolute bottom-0 right-0 gradient-primary w-10 h-10 rounded-full items-center justify-center border-4 border-white shadow-lg">
                <Text className="text-white text-base">✓</Text>
              </View>
            </View>
            <Text className="text-xl font-bold text-gray-800 mt-4">Nattapong Yaimakmak</Text>
            <Text className="text-gray-500 text-sm mt-1">nattapong56@gmail.com</Text>

            <TouchableOpacity className="bg-gradient-to-r from-purple-100 to-indigo-100 px-6 py-3 rounded-full mt-4 shadow-md">
              <Text className="text-purple-700 font-bold">✏️ แก้ไขโปรไฟล์</Text>
            </TouchableOpacity>
          </View>

          {/* Stats with Premium Design */}
          <View className="flex-row justify-around mt-6 pt-6 border-t border-purple-100">
            <View className="items-center">
              <View className="bg-purple-100 w-16 h-16 rounded-2xl items-center justify-center mb-2 shadow-sm">
                <Text className="text-3xl font-bold text-purple-600">12</Text>
              </View>
              <Text className="text-gray-500 text-sm mt-1">คำสั่งซื้อ</Text>
            </View>
            <View className="items-center">
              <View className="bg-pink-100 w-16 h-16 rounded-2xl items-center justify-center mb-2 shadow-sm">
                <Text className="text-3xl font-bold text-pink-600">5</Text>
              </View>
              <Text className="text-gray-500 text-sm mt-1">คูปอง</Text>
            </View>
            <View className="items-center">
              <View className="bg-indigo-100 w-16 h-16 rounded-2xl items-center justify-center mb-2 shadow-sm">
                <Text className="text-2xl font-bold text-indigo-600">250</Text>
              </View>
              <Text className="text-gray-500 text-sm mt-1">แต้มสะสม</Text>
            </View>
          </View>
        </View>

        {/* Shipping Address with Gradient */}
        <View className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-3xl shadow-md p-5 mb-6 border border-purple-200">
          <View className="flex-row items-start">
            <Text className="text-3xl mr-3">🏠</Text>
            <View className="flex-1">
              <Text className="text-gray-800 font-bold mb-2">ที่อยู่จัดส่งหลัก</Text>
              <Text className="text-gray-600 text-sm leading-5">
                เลขที่ 128/45 ซอยสุขสันต์ 5 ถนนลาดพร้าว แขวงคลองเจ้าคุณสิงห์ เขตลาดพร้าว กรุงเทพมหานคร 10310
              </Text>
            </View>
            <TouchableOpacity>
              <Text className="text-purple-600 font-bold">แก้ไข</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Menu Items with Premium Cards */}
        <View className="glass-card rounded-3xl shadow-lg overflow-hidden border border-purple-100">
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              className={`flex-row items-center justify-between p-4 ${index < menuItems.length - 1 ? 'border-b border-purple-50' : ''
                }`}
            >
              <View className="flex-row items-center">
                <View className="bg-purple-50 w-12 h-12 rounded-xl items-center justify-center mr-3">
                  <Text className="text-2xl">{item.icon}</Text>
                </View>
                <Text className="text-gray-700 font-bold">{item.label}</Text>
              </View>
              <View className="flex-row items-center">
                {item.badge && (
                  <View className="gradient-accent px-3 py-1 rounded-full mr-2 shadow-sm">
                    <Text className="text-white text-xs font-bold">{item.badge}</Text>
                  </View>
                )}
                <Text className="text-purple-400 text-xl">›</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button with Gradient */}
        <TouchableOpacity
          className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-3xl shadow-md p-4 mt-6 items-center border border-pink-200"
          onPress={() => alert("ออกจากระบบ")}
        >
          <Text className="text-pink-600 font-bold text-base">🚪 ออกจากระบบ</Text>
        </TouchableOpacity>

        {/* App Version */}
        <Text className="text-center text-gray-400 text-sm mt-6">
          Chinabud  Shop v2.0.0
        </Text>
      </ScrollView>
    </View>
  );
};

export default Profile;