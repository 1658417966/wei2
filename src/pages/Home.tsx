import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  MessageSquare, 
  Mail, 
  Phone, 
  ShoppingCart,
  Star,
  Shield,
  Truck
} from 'lucide-react';
import { toast } from 'sonner';
import EmailSender from '../components/EmailSender';

// 定义产品数据
const productData = {
  name: "AirFlow Smart Mask Pro",
  description: "革命性的智能空气净化口罩，采用中国专利技术，提供医院级防护同时保持极佳透气性",
  tagline: "重新定义呼吸体验",
  price: 99.99,
  rating: 4.9,
  reviews: 256,
  features: [
    { title: "专利过滤技术", description: "采用纳米级HEPA过滤层，过滤效率高达99.97%" },
    { title: "智能通风系统", description: "内置微型风扇，根据呼吸频率自动调节风速" },
    { title: "健康监测", description: "实时监测空气质量和用户呼吸健康数据" },
    { title: "可充电设计", description: "Type-C快速充电，一次充电可持续使用8小时" },
    { title: "超轻材质", description: "仅重35克，佩戴舒适，适合长时间使用" },
    { title: "APP连接", description: "通过手机APP查看历史数据和个性化设置" }
  ],
  specifications: [
    { name: "过滤效率", value: "99.97%" },
    { name: "电池续航", value: "8小时" },
    { name: "充电时间", value: "1.5小时" },
    { name: "重量", value: "35克" },
    { name: "适用人群", value: "成人" },
    { name: "材质", value: "食品级硅胶+ABS" },
    { name: "尺寸", value: "可调节，适合不同脸型" }
  ],
  images: [
    "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=smart%20mask%20with%20technology%20features%20white%20color%20professional%20photography&sign=10e26e0c56c464a0b2c31d6d2f70c6a8",
    "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=smart%20mask%20wearing%20on%20person%20showing%20comfort%20and%20technology&sign=e5d5ca6a600dbe8ec3b2bf15a5e4a526",
    "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=smart%20mask%20technical%20specifications%20and%20components%20close%20up&sign=7180029d2d179bcfc5e23d79fdee0716",
    "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=smart%20mask%20app%20interface%20on%20smartphone%20screen&sign=26dce259a5421cde05a3e8d0829edc92"
  ]
};

// 预定义的邮箱地址
const CONTACT_EMAIL = "1658417966@qq.com";

export default function Home() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isPreorderFormOpen, setIsPreorderFormOpen] = useState(false);

  // 动画变体
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  // 处理预购表单成功提交
  const handlePreorderSuccess = () => {
    toast.success("预购信息已发送！我们会尽快与您联系。");
    setIsPreorderFormOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-white">
      {/* 导航栏 */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xl font-bold text-blue-600 dark:text-blue-400"
          >
            <span className="inline-block transform -rotate-2">Innovat</span>
            <span className="inline-block transform rotate-1">ech</span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-6"
          >
            <a href="#features" className="hidden md:block hover:text-blue-600 dark:hover:text-blue-400 transition-colors">特性</a>
            <a href="#specs" className="hidden md:block hover:text-blue-600 dark:hover:text-blue-400 transition-colors">规格</a>
                <button 
                 onClick={() => setIsPreorderFormOpen(true)}
                 className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white px-6 py-2 rounded-full transition-all hover:shadow-lg flex items-center gap-2 relative group"
               >
                 <ShoppingCart size={18} />
                 <span>预购</span>
                 <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900/90 dark:bg-gray-800/90 text-white text-xs py-1 px-2 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10">
                   早鸟优惠中 | 联系邮箱: {CONTACT_EMAIL}
                 </span>
               </button>
          </motion.div>
        </div>
      </nav>

      {/* 英雄区 */}
      <section className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <span className="inline-block bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 px-4 py-1 rounded-full text-sm font-medium">
                中国创新
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                {productData.name}
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300">
                {productData.tagline}
              </p>
            </div>

            <p className="text-gray-600 dark:text-gray-300 text-lg">
              {productData.description}
            </p>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={20} 
                    fill={i < Math.floor(productData.rating) ? "#fbbf24" : "none"} 
                    color={i < Math.floor(productData.rating) ? "#fbbf24" : "#d1d5db"} 
                  />
                ))}
              </div>
              <span className="text-gray-600 dark:text-gray-300">
                {productData.rating} ({productData.reviews} 评价)
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                ${productData.price}
              </span>
              
                <button 
                 onClick={() => setIsPreorderFormOpen(true)}
                 className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white px-8 py-3 rounded-full text-lg font-medium transition-all hover:shadow-lg flex items-center justify-center gap-2 relative group"
               >
                 <ShoppingCart size={20} />
                 <span>立即预购</span>
                 <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900/90 dark:bg-gray-800/90 text-white text-xs py-1 px-2 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10">
                   限量发售 · 先到先得 | 联系邮箱: {CONTACT_EMAIL}
                 </span>
               </button>
              
              <button className="border border-gray-300 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 px-6 py-3 rounded-full text-lg font-medium transition-all hover:text-blue-600 dark:hover:text-blue-400">
                了解更多
              </button>
            </div>

            <div className="flex gap-6 pt-4">
              <div className="flex items-center gap-2">
                <Shield className="text-green-500" size={20} />
                <span>安全保障</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="text-blue-500" size={20} />
                <span>全球配送</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="text-purple-500" size={20} />
                <span>24/7支持</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto overflow-hidden rounded-2xl shadow-2xl bg-gradient-to-br from-blue-100/50 to-purple-100/50 dark:from-blue-900/20 dark:to-purple-900/20">
              <img 
                src={productData.images[selectedImage]} 
                alt={`${productData.name} view ${selectedImage + 1}`} 
                className="w-full h-full object-contain p-6"
              />
              
              {/* 浮动装饰元素 */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-400/20 dark:bg-blue-500/10 rounded-full blur-xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-purple-400/20 dark:bg-purple-500/10 rounded-full blur-xl"></div>
            </div>
            
            {/* 缩略图导航 */}
            <div className="flex justify-center gap-3 mt-6">
              {productData.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-16 h-16 rounded-lg overflow-hidden transition-all ${
                    selectedImage === index 
                      ? 'ring-2 ring-blue-500 dark:ring-blue-400 shadow-md scale-105' 
                      : 'opacity-70 hover:opacity-100 hover:scale-105'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 特性区域 */}
      <section id="features" className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">革命性技术，引领创新</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              AirFlow Smart Mask Pro 融合了多项专利技术，为您提供前所未有的呼吸体验
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productData.features.map((feature, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100 dark:border-gray-700"
              >
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/40 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="text-blue-600 dark:text-blue-400" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 规格区域 */}
      <section id="specs" className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">技术规格</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              精心设计的每一个细节，确保卓越的性能和用户体验
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <tbody>
                  {productData.specifications.map((spec, index) => (
                    <tr 
                      key={index} 
                      className={`border-b border-gray-100 dark:border-gray-800 last:border-0 ${
                        index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800/50' : ''
                      }`}
                    >
                      <td className="px-8 py-5 font-medium">{spec.name}</td>
                      <td className="px-8 py-5 text-right text-gray-600 dark:text-gray-300">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 客户评价 */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">国际专家评测</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              全球权威机构和用户的真实评价
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Sarah Johnson",
                title: " respiratory specialist",
                comment: "这是我见过的最具创新性的个人防护设备，不仅防护效果卓越，而且解决了长时间佩戴的舒适度问题。",
                avatar: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=professional%20woman%20doctor%20portrait&sign=1a70f93f39202ffdd636c1f19aecf2a0"
              },
              {
                name: "Michael Chen",
                title: "Tech Reviewer",
                comment: "中国创新再次惊艳世界！这款智能口罩的技术含量令人印象深刻，APP连接功能也非常实用。",
                avatar: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=tech%20reviewer%20asian%20man%20portrait&sign=148ca134ac7224a61bde485d3452d164"
              },
              {
                name: "Emma Wilson",
                title: "Health & Wellness Blogger",
                comment: "作为一个关注健康的博主，我强烈推荐这款产品。它不仅实用，而且设计精美，佩戴舒适。",
                avatar: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=wellness%20blogger%20woman%20portrait&sign=5ce04ead4b86850b57cebf1c32a05393"
              }
            ].map((review, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl hover:shadow-lg transition-all border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-center gap-3 mb-4">
                  <img 
                    src={review.avatar} 
                    alt={review.name} 
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">{review.name}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{review.title}</p>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 italic">"{review.comment}"</p>
                <div className="mt-4 flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#fbbf24" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 呼吁行动 */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              成为第一批体验未来科技的人
            </h2>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
              预购即可享受早鸟优惠和独家赠品，限量发售，先到先得
            </p>
                <button 
                 onClick={() => setIsPreorderFormOpen(true)}
                 className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-full text-lg font-medium transition-all hover:shadow-lg flex items-center justify-center gap-2 mx-auto relative group"
               >
                 <ShoppingCart size={20} />
                 <span>立即预购</span>
                 <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900/90 dark:bg-gray-800/90 text-white text-xs py-1 px-2 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10">
                   享独家赠品 · 优先发货 | 联系邮箱: {CONTACT_EMAIL}
                 </span>
               </button>
          </motion.div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-xl font-bold mb-4">
                <span className="inline-block transform -rotate-2">Innovat</span>
                <span className="inline-block transform rotate-1">ech</span>
              </div>
              <p className="text-gray-400">
                致力于将中国创新带给世界，打造未来生活方式
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">产品</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">智能口罩</a></li>
                <li><a href="#" className="hover:text-white transition-colors">空气净化器</a></li>
                <li><a href="#" className="hover:text-white transition-colors">健康监测</a></li>
                <li><a href="#" className="hover:text-white transition-colors">配件</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">公司</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">关于我们</a></li>
                <li><a href="#" className="hover:text-white transition-colors">联系方式</a></li>
                <li><a href="#" className="hover:text-white transition-colors">合作伙伴</a></li>
                <li><a href="#" className="hover:text-white transition-colors">新闻中心</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">联系我们</h3>
              <ul className="space-y-2 text-gray-400">
                 <li className="flex items-center gap-2">
                  <Mail size={16} />
                  <a href={`mailto:${CONTACT_EMAIL}`} className="hover:underline">{CONTACT_EMAIL}</a>
                  <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-0.5 rounded-full">已配置</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone size={16} />
                  <span>+86 123 4567 8910</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} InnovatTech. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* 预购表单模态框 */}
      {isPreorderFormOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsPreorderFormOpen(false)}
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-md w-full p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">预购 {productData.name}</h3>
              <button 
                onClick={() => setIsPreorderFormOpen(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <EmailSender 
              recipient={CONTACT_EMAIL}
              subject={`预购咨询: ${productData.name}`}
              body={`您好，我对 ${productData.name} 很感兴趣，想了解更多预购详情。`}
              onSendSuccess={handlePreorderSuccess}
            />
            
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}