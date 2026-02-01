import {
  ScrollView,
  Image,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from "react-native";
import React, { useState } from "react";
import { products } from "../data/items";

const MainPage = ({ navigation }: any) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View className="flex-1 bg-gradient-to-b from-gray-50 to-white">
      <StatusBar barStyle="light-content" backgroundColor="#8b5cf6" />

      {/* Hero Section with Gradient */}
      <View className="glass-header px-5 pb-6 pt-2">
        <View className="mb-4">
          <Text className="text-purple-100 text-base font-medium">✨ ยินดีต้อนรับสู่</Text>
          <Text className="text-white text-3xl font-bold tracking-wide">Chinabud Shop</Text>
          <Text className="text-purple-200 text-sm mt-1">🎯 คุณภาพระดับพรีเมียม ราคาสุดคุ้ม!</Text>
        </View>

        {/* Search Bar with Glass Effect */}
        <View className="glass-card flex-row items-center rounded-2xl px-4 py-3 shadow-xl">
          <Text className="text-purple-400 mr-2">🔍</Text>
          <TextInput
            className="flex-1 text-gray-800 text-base"
            placeholder="ค้นหาสินค้าที่ต้องการ..."
            placeholderTextColor="#9ca3af"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Categories Quick Access with Vibrant Colors */}
      <View className="px-5 py-4">
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View className="flex-row gap-3">
            <TouchableOpacity className="bg-gradient-to-r from-purple-500 to-indigo-500 px-6 py-3 rounded-full shadow-md">
              <Text className="text-white font-bold">📱 ไอที</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-gradient-to-r from-pink-500 to-rose-500 px-6 py-3 rounded-full shadow-md">
              <Text className="text-white font-bold">👕 แฟชั่น</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-3 rounded-full shadow-md">
              <Text className="text-white font-bold">🏠 ของใช้</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3 rounded-full shadow-md">
              <Text className="text-white font-bold">💄 ความงาม</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-gradient-to-r from-violet-500 to-purple-500 px-6 py-3 rounded-full shadow-md">
              <Text className="text-white font-bold">⚡ โปรโมชั่น</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>

      {/* Products Section */}
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-gray-800 text-xl font-bold">✨ สินค้าแนะนำ</Text>
          <TouchableOpacity>
            <Text className="text-purple-600 font-semibold">ดูทั้งหมด →</Text>
          </TouchableOpacity>
        </View>

        {/* Product Grid with Premium Cards */}
        <View className="flex-row flex-wrap justify-between">
          {filteredProducts.map((p) => (
            <TouchableOpacity
              key={p.id}
              onPress={() => navigation.navigate("ProductDetail", { product: p })}
              className="w-[48%] mb-4"
            >
              <View className="glass-card rounded-3xl shadow-lg overflow-hidden">
                <View className="relative">
                  <Image
                    source={{ uri: p.image }}
                    style={{ width: "100%", height: 160 }}
                    resizeMode="cover"
                  />
                  {/* Gradient Overlay */}
                  <View className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <View className="absolute top-2 left-2 gradient-accent px-3 py-1.5 rounded-full">
                    <Text className="text-white text-xs font-bold">🔥 HOT</Text>
                  </View>
                </View>
                <View className="p-3">
                  <Text
                    className="text-gray-800 font-bold text-sm mb-1"
                    numberOfLines={2}
                  >
                    {p.name}
                  </Text>
                  <View className="flex-row items-center justify-between">
                    <Text className="text-purple-600 font-bold text-lg">
                      ฿{p.price.toLocaleString()}
                    </Text>
                  </View>
                  <View className="flex-row items-center mt-2 gap-2">
                    <View className="bg-purple-100 px-2 py-1 rounded-lg">
                      <Text className="text-purple-700 text-xs font-bold">🚚 ส่งฟรี</Text>
                    </View>
                    <Text className="text-gray-400 text-xs">
                      ⭐ {(Math.random() * 0.5 + 4.5).toFixed(1)}
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {filteredProducts.length === 0 && (
          <View className="items-center py-10">
            <Text className="text-6xl mb-4">🔍</Text>
            <Text className="text-gray-500 text-lg">ไม่พบสินค้าที่ค้นหา</Text>
            <Text className="text-gray-400 text-sm mt-2">ลองค้นหาด้วยคำอื่นดูนะคะ</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default MainPage;
