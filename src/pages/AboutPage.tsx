import React, { useEffect } from 'react';
import { LocationHeader } from '../components/LocationHeader';
import { motion } from 'motion/react';
import { ShoppingBag, Heart, ShieldCheck, Globe, Users, Leaf } from 'lucide-react';
import { toast } from 'sonner';
import { useLocation } from 'react-router-dom';

import { Footer } from '../components/Footer';

export const AboutPage: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [hash]);

  return (
    <div className="min-h-screen bg-surface">
      <LocationHeader />
      
      <main className="max-w-4xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="w-20 h-20 bg-brand rounded-3xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-brand/20">
            <ShoppingBag size={40} />
          </div>
          <h1 className="text-4xl font-bold text-ink mb-4">关于尾餐侠</h1>
          <p className="text-xl text-muted">拯救每一份美食，守护我们的地球。</p>
        </motion.div>

        <section className="space-y-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-bold text-ink mb-6 flex items-center gap-2">
                <Globe className="text-brand" />
                我们的使命
              </h2>
              <p className="text-muted leading-relaxed mb-4">
                在全球范围内，每年有超过三分之一的食物被浪费。而在城市中，许多高品质的餐厅、面包店和超市在营业结束时，仍有大量新鲜、美味的食物未能售出。这些食物往往因为“不再完美”或“即将过时”而被丢弃，造成了巨大的资源浪费和环境压力。
              </p>
              <p className="text-muted leading-relaxed">
                尾餐侠的诞生，就是为了打破这种不平衡。我们通过技术手段，连接商家与消费者，让这些“余量美食”以极具吸引力的价格（通常低至3折）找到归宿。这不仅让消费者享受到了实惠，也帮助商家减少了损失，更重要的是，我们共同为地球减少了碳足迹，实现了真正的可持续发展。
              </p>
            </div>
            <div className="bg-brand/5 rounded-[2.5rem] p-8 aspect-square flex items-center justify-center">
              <Leaf size={120} className="text-brand opacity-20" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "热爱美食",
                desc: "我们相信每一份精心制作的食物都值得被尊重和品尝。"
              },
              {
                icon: ShieldCheck,
                title: "品质保证",
                desc: "所有入驻商家均经过严格核验，确保食品安全与品质。"
              },
              {
                icon: Users,
                title: "社区共建",
                desc: "我们正在构建一个充满爱心与责任感的环保美食社区。"
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 text-center">
                <div className="w-12 h-12 bg-brand/10 rounded-2xl flex items-center justify-center text-brand mx-auto mb-6">
                  <item.icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-ink mb-3">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <section className="py-12">
            <h2 className="text-2xl font-bold text-ink mb-10 text-center">如何运作</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { step: "01", title: "发现余量", desc: "商家在营业结束前，将当日未售出的高品质餐品上线。" },
                { step: "02", title: "在线下单", desc: "用户通过尾餐侠以极低价格预订心仪的“惊喜盲盒”。" },
                { step: "03", title: "到店取餐", desc: "在指定时间内前往门店，出示取餐码，开启美味之旅。" }
              ].map((item, idx) => (
                <div key={idx} className="relative">
                  <span className="text-6xl font-black text-brand/5 absolute -top-8 -left-4 select-none">{item.step}</span>
                  <h3 className="text-lg font-bold text-ink mb-3 relative z-10">{item.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="py-12">
            <h2 className="text-2xl font-bold text-ink mb-10 text-center">我们的影响力</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: "减少食物浪费", value: "50,000+ 份", sub: "累计拯救餐品" },
                { label: "减少碳排放", value: "125 吨", sub: "相当于种植 6000 棵树" },
                { label: "为用户节省", value: "¥2,000,000+", sub: "平均每单节省 65%" },
                { label: "合作伙伴", value: "1,200+", sub: "覆盖全国 20+ 城市" }
              ].map((stat, idx) => (
                <div key={idx} className="bg-brand-light/30 p-6 rounded-3xl text-center">
                  <p className="text-sm text-brand font-bold mb-2">{stat.label}</p>
                  <p className="text-2xl font-bold text-ink mb-1">{stat.value}</p>
                  <p className="text-[10px] text-muted font-medium">{stat.sub}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="py-12">
            <h2 className="text-2xl font-bold text-ink mb-10 text-center flex items-center justify-center gap-2">
              <Users className="text-brand" />
              小组分工
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "康秩诚",
                  roles: ["信息架构设计", "Markdown生成", "网页制作与完善", "小组汇报"]
                },
                {
                  name: "金烨冉",
                  roles: ["情景故事设计", "PPT制作", "小组汇报"]
                },
                {
                  name: "刘佳",
                  roles: ["情景故事设计", "PPT制作", "小组汇报"]
                }
              ].map((member, idx) => (
                <div key={idx} className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
                  <h3 className="text-xl font-bold text-brand mb-4 border-b border-brand/10 pb-2">{member.name}</h3>
                  <ul className="space-y-2">
                    {member.roles.map((role, roleIdx) => (
                      <li key={roleIdx} className="text-sm text-muted flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-brand rounded-full shrink-0" />
                        {role}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <div id="join-us" className="bg-ink text-white rounded-[3rem] p-12 text-center">
            <h2 className="text-3xl font-bold mb-6">加入我们，一起行动</h2>
            <p className="text-white/80 mb-10 max-w-xl mx-auto">
              无论你是想要寻找实惠美食的食客，还是希望减少损耗的商家，尾餐侠都欢迎你的加入。
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button 
                onClick={() => toast.success('申请已提交，我们的工作人员会尽快联系您')}
                className="bg-brand text-white px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform"
              >
                成为合作伙伴
              </button>
              <button 
                onClick={() => toast.info('正在连接在线客服...')}
                className="bg-white/10 text-white border border-white/20 px-10 py-4 rounded-full font-bold hover:bg-white/20 transition-all"
              >
                联系客服
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};
