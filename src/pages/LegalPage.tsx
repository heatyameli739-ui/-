import React, { useState } from 'react';
import { LocationHeader } from '../components/LocationHeader';
import { motion } from 'motion/react';
import { Shield, Lock, FileText, Scale } from 'lucide-react';

import { Footer } from '../components/Footer';

export const LegalPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'refund'>('privacy');

  const content = {
    privacy: {
      title: "隐私政策",
      icon: Lock,
      sections: [
        {
          h: "信息收集",
          p: "我们收集的信息包括您在注册时提供的手机号、昵称，以及在使用过程中产生的订单信息、位置信息（用于推荐周边商家）。我们承诺不会将您的个人信息出售给第三方。"
        },
        {
          h: "信息使用",
          p: "您的信息主要用于提供服务、优化推荐、发送订单通知以及保障交易安全。位置信息仅在您授权的情况下用于计算距离。"
        },
        {
          h: "信息保护",
          p: "我们采用行业领先的加密技术存储您的敏感数据，并定期进行安全审计，防止数据泄露或被非法访问。"
        }
      ]
    },
    terms: {
      title: "服务协议",
      icon: FileText,
      sections: [
        {
          h: "账户注册",
          p: "用户需提供真实有效的联系方式进行注册。每个用户仅限拥有一个主账户，严禁通过恶意注册获取不正当利益。"
        },
        {
          h: "交易规则",
          p: "尾餐侠平台展示的均为商家余量餐品，价格具有特殊性。用户下单后需在规定时间内到店取餐，逾期未取可能导致订单失效且无法退款。"
        },
        {
          h: "用户行为",
          p: "用户在使用平台服务时应遵守法律法规，不得发布虚假评价、恶意骚扰商家或利用系统漏洞进行欺诈。"
        }
      ]
    },
    refund: {
      title: "退款说明",
      icon: Scale,
      sections: [
        {
          h: "退款条件",
          p: "由于余量餐品的特殊性（通常为临期或当日剩余），一旦下单成功且商家已确认，原则上不支持无理由退款。"
        },
        {
          h: "特殊情况",
          p: "如遇商家无法提供餐品、餐品严重不符或存在食品安全问题，用户可申请退款。需提供相关凭证（如照片），平台将在24小时内介入处理。"
        },
        {
          h: "退款流程",
          p: "审核通过后，款项将原路退回至您的支付账户或平台余额，预计1-3个工作日到账。"
        }
      ]
    }
  };

  const activeContent = content[activeTab];

  return (
    <div className="min-h-screen bg-surface">
      <LocationHeader />
      
      <main className="max-w-5xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar */}
          <aside className="w-full md:w-64 shrink-0">
            <div className="bg-white rounded-[2rem] p-4 shadow-sm border border-gray-100 sticky top-32">
              <h1 className="text-xl font-bold text-ink px-4 mb-6 flex items-center gap-2">
                <Shield className="text-brand" size={20} />
                法律条款
              </h1>
              <nav className="space-y-2">
                {(Object.keys(content) as Array<keyof typeof content>).map((key) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-sm font-bold transition-all ${
                      activeTab === key ? 'bg-brand text-white shadow-lg shadow-brand/20' : 'text-muted hover:bg-gray-50'
                    }`}
                  >
                    {React.createElement(content[key].icon, { size: 18 })}
                    {content[key].title}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <div className="flex-1">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100"
            >
              <h2 className="text-3xl font-bold text-ink mb-10 border-b pb-6">{activeContent.title}</h2>
              <div className="space-y-12">
                {activeContent.sections.map((section, idx) => (
                  <div key={idx}>
                    <h3 className="text-lg font-bold text-ink mb-4 flex items-center gap-3">
                      <span className="w-6 h-6 bg-brand/10 text-brand rounded-full flex items-center justify-center text-xs">
                        {idx + 1}
                      </span>
                      {section.h}
                    </h3>
                    <p className="text-muted leading-relaxed pl-9">
                      {section.p}
                    </p>
                  </div>
                ))}
              </div>
              
              <div className="mt-16 pt-8 border-t text-xs text-muted text-center">
                最后更新日期：2026年4月1日
              </div>

              <div className="mt-8 p-6 bg-gray-50 rounded-3xl text-center">
                <p className="text-sm text-ink font-bold mb-2">对条款有疑问？</p>
                <p className="text-xs text-muted mb-4">如果您对以上条款有任何疑问，请联系我们的法务团队。</p>
                <button className="text-brand text-xs font-bold hover:underline">legal@mealknight.com</button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
