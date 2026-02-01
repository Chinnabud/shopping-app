import { View, Text, ScrollView, Image, TouchableOpacity, StatusBar } from 'react-native'
import React, { useState } from 'react'

const DetailScreen = ({ route, navigation }: any) => {
  const { product } = route.params
  const [quantity, setQuantity] = useState(1)

  const increaseQty = () => setQuantity(prev => prev + 1)
  const decreaseQty = () => setQuantity(prev => prev > 1 ? prev - 1 : 1)

  return (
    <View className='flex-1 bg-gray-50'>
      <StatusBar barStyle='light-content' backgroundColor="#8b5cf6" />

      {/* Product Image Section with Gradient Overlay */}
      <View className='relative bg-white'>
        <Image
          className='w-full h-80'
          source={{ uri: product.image }}
          resizeMode='contain'
        />
        {/* Gradient Overlay */}
        <View className='absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/30' />
        {/* Premium Badges */}
        <View className='absolute top-4 left-4 flex-row gap-2'>
          <View className='gradient-primary rounded-full px-4 py-2 shadow-lg'>
            <Text className='text-white text-xs font-bold'>✨ สินค้ามาใหม่</Text>
          </View>
          <View className='gradient-accent rounded-full px-4 py-2 shadow-lg'>
            <Text className='text-white text-xs font-bold'>🔥 -20%</Text>
          </View>
        </View>
      </View>

      <ScrollView className='flex-1' showsVerticalScrollIndicator={false}>
        <View className='glass-card mx-4 -mt-6 rounded-3xl shadow-2xl px-5 pt-5 pb-8'>
          {/* Product Info */}
          <Text className='text-2xl font-bold text-gray-900 mb-2'>
            {product.name}
          </Text>

          <View className='flex-row items-center mb-4'>
            <Text className='text-3xl font-bold text-purple-600'>
              ฿{product.price.toLocaleString()}
            </Text>
            <Text className='text-gray-400 line-through ml-3 text-lg'>
              ฿{Math.floor(product.price * 1.2).toLocaleString()}
            </Text>
            <View className='ml-2 bg-pink-100 px-2 py-1 rounded-lg'>
              <Text className='text-pink-600 text-xs font-bold'>ประหยัด 20%</Text>
            </View>
          </View>

          {/* Rating & Sales */}
          <View className='flex-row items-center gap-4 mb-6'>
            <View className='flex-row items-center'>
              <Text className='text-amber-400 text-lg'>⭐⭐⭐⭐⭐</Text>
              <Text className='text-gray-600 ml-1 text-sm'>(4.8)</Text>
            </View>
            <Text className='text-gray-300'>•</Text>
            <Text className='text-gray-600 text-sm'>🔥 ขายแล้ว 1.2k ชิ้น</Text>
          </View>

          <View className='h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent mb-6' />

          {/* Shipping Info with Premium Design */}
          <View className='bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-4 mb-6 border border-purple-100'>
            <View className='flex-row items-center'>
              <Text className='text-3xl mr-3'>🚚</Text>
              <View>
                <Text className='text-purple-700 font-bold text-base'>ส่งฟรีทั่วประเทศ</Text>
                <Text className='text-purple-600 text-sm'>⏱️ จัดส่งภายใน 1-3 วันทำการ</Text>
              </View>
            </View>
          </View>

          {/* Description */}
          <View className='mb-6'>
            <Text className='text-lg font-bold text-gray-800 mb-3'>
              📝 รายละเอียดสินค้า
            </Text>
            <Text className='text-gray-600 leading-6'>
              {product.description}
            </Text>
          </View>

          {/* Store Info with Glass Effect */}
          <View className='glass-card rounded-2xl p-4 border border-purple-100'>
            <View className='flex-row items-center'>
              <View className='w-14 h-14 gradient-primary rounded-full items-center justify-center shadow-md'>
                <Text className='text-white font-bold text-xl'>C</Text>
              </View>
              <View className='ml-3 flex-1'>
                <Text className='font-bold text-gray-800 text-base'>Chinabud  Shop</Text>
                <Text className='text-gray-500 text-sm'>⭐ ร้านค้าคุณภาพ • ตอบกลับภายใน 1 ชม.</Text>
              </View>
              <TouchableOpacity className='gradient-primary px-5 py-2.5 rounded-xl shadow-md'>
                <Text className='text-white font-bold'>💬 แชท</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Spacer for bottom bar */}
        <View className='h-24' />
      </ScrollView>

      {/* Bottom Action Bar with Premium Design */}
      <View className='absolute bottom-0 left-0 right-0 bg-white px-5 py-4 border-t border-purple-100 shadow-2xl'>
        <View className='flex-row items-center gap-4'>
          {/* Quantity Selector with Purple Theme */}
          <View className='flex-row items-center bg-purple-50 rounded-xl border border-purple-200'>
            <TouchableOpacity
              onPress={decreaseQty}
              className='px-4 py-3'
            >
              <Text className='text-purple-600 text-xl font-bold'>−</Text>
            </TouchableOpacity>
            <Text className='text-purple-800 font-bold text-lg px-3'>{quantity}</Text>
            <TouchableOpacity
              onPress={increaseQty}
              className='px-4 py-3'
            >
              <Text className='text-purple-600 text-xl font-bold'>+</Text>
            </TouchableOpacity>
          </View>

          {/* Add to Cart Button with Gradient */}
          <TouchableOpacity
            onPress={() => alert(`เพิ่ม ${product.name} จำนวน ${quantity} ชิ้น ลงตะกร้าเรียบร้อย!`)}
            className='flex-1 gradient-primary rounded-xl py-4 items-center shadow-xl'
            activeOpacity={0.8}
          >
            <Text className='text-white font-bold text-base'>
              🛒 เพิ่มลงตะกร้า
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

export default DetailScreen