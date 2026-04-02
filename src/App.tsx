/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

/**
 * FAQ Item Component
 */
function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-[#E5E5E7]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-[18px] md:text-[20px] font-bold text-[#1D1D1F] pr-8">
          {question}
        </span>
        <div className="relative w-5 h-5 flex items-center justify-center shrink-0">
          <div className="absolute w-full h-0.5 bg-[#007AFF] rounded-full" />
          <motion.div 
            animate={{ rotate: isOpen ? 0 : 90 }}
            className="absolute w-full h-0.5 bg-[#007AFF] rounded-full"
          />
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-[#86868B] text-[16px] md:text-[18px] leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Program Accordion Item Component
 */
function ProgramAccordionItem({ week, title, subtitle, lessons, result, isOpen, onToggle }: any) {
  return (
    <div className="border-b border-[#E5E5E7] overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-8 md:py-10 text-left group transition-colors hover:bg-white/50 px-4 -mx-4"
      >
        <div className="flex items-center gap-6 md:gap-10">
          <span className="text-[24px] md:text-[32px] font-bold text-[#007AFF]">
            {week}
          </span>
          <div>
            <h3 className="text-[18px] md:text-[24px] font-bold text-[#1D1D1F] tracking-tight">
              {title}
            </h3>
            <p className="text-[#86868B] text-[14px] md:text-[16px]">
              {subtitle}
            </p>
          </div>
        </div>
        <div className="relative w-6 h-6 flex items-center justify-center shrink-0">
          <div className="absolute w-full h-0.5 bg-[#1D1D1F] rounded-full" />
          <motion.div 
            animate={{ rotate: isOpen ? 0 : 90 }}
            className="absolute w-full h-0.5 bg-[#1D1D1F] rounded-full"
          />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="pb-10 pl-0 md:pl-[104px]">
              {/* Desktop Table */}
              <div className="hidden md:block overflow-hidden rounded-2xl border border-[#E5E5E7] bg-white mb-6">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F5F5F7] border-b border-[#E5E5E7]">
                      <th className="py-4 px-6 text-[14px] font-bold text-[#1D1D1F] w-16">№</th>
                      <th className="py-4 px-6 text-[14px] font-bold text-[#1D1D1F]">Тема</th>
                      <th className="py-4 px-6 text-[14px] font-bold text-[#1D1D1F]">Результат</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lessons.map((lesson: any, i: number) => (
                      <tr key={i} className="border-b border-[#E5E5E7] last:border-0 hover:bg-[#FAFAFA] transition-colors">
                        <td className="py-4 px-6 text-[14px] text-[#86868B]">{lesson.id}</td>
                        <td className="py-4 px-6 text-[15px] font-medium text-[#1D1D1F]">{lesson.topic}</td>
                        <td className="py-4 px-6 text-[14px] text-[#86868B]">{lesson.result}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden space-y-4 mb-6">
                {lessons.map((lesson: any, i: number) => (
                  <div key={i} className="bg-white p-5 rounded-2xl border border-[#E5E5E7]">
                    <div className="text-[12px] font-bold text-[#007AFF] mb-1">{lesson.id}</div>
                    <div className="text-[16px] font-bold text-[#1D1D1F] mb-2">{lesson.topic}</div>
                    <div className="text-[14px] text-[#86868B]">{lesson.result}</div>
                  </div>
                ))}
              </div>

              {/* Week Result */}
              <div className="bg-[#E8F5E9] p-6 rounded-2xl">
                <div className="text-[14px] font-bold text-[#1D1D1F] mb-1 uppercase tracking-wider opacity-60">Результат недели:</div>
                <div className="text-[16px] md:text-[18px] font-bold text-[#1D1D1F]">
                  {result}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * App Component - Apple-style Landing Page Hero Section
 * Features a marquee at the top and centered hero content with fade-in animations.
 */
export default function App() {
  const marqueeText = "1,5 млн с первого продукта • за 2 недели • Без команды • Без показа лица • С помощью ИИ • ";
  const [openWeek, setOpenWeek] = useState(0);
  
  // Animation variants for staggered fade-in
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
    },
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans selection:bg-[#007AFF]/20">
      {/* Marquee Section */}
      <div className="marquee-container fixed top-0 w-full z-50">
        <div className="animate-marquee">
          {/* Repeat text multiple times for a seamless loop */}
          {[...Array(10)].map((_, i) => (
            <span key={i} className="px-4">{marqueeText}</span>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <motion.section 
        className="relative min-h-[100vh] flex flex-col items-center justify-center px-6 pt-24 pb-12 md:pt-0 md:pb-0"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Main Content Container */}
        <div className="max-w-5xl w-full text-center">
          
          {/* Headline */}
          <motion.h1 
            variants={itemVariants}
            className="text-[36px] md:text-[56px] lg:text-[64px] font-bold text-[#1D1D1F] tracking-tight leading-[1.1] mb-6"
          >
            Собери свой инфопродукт <br className="hidden md:block" />
            <span className="text-[#007AFF]">за 4 недели</span> — и начни <br className="hidden md:block" />
            зарабатывать на своих знаниях
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            variants={itemVariants}
            className="text-[16px] md:text-[20px] text-[#86868B] max-w-2xl mx-auto leading-relaxed mb-10 font-normal"
          >
            Пошаговая система для тех, кто хочет превратить свои знания в деньги. 
            Без команды и без бюджета - с помощью нейросетей.
          </motion.p>

          {/* CTA Button */}
          <motion.div variants={itemVariants}>
            <a 
              href="#tariffs"
              className="inline-block bg-[#1D1D1F] text-white px-[36px] py-[18px] rounded-[50px] text-[18px] font-semibold transition-all duration-300 hover:bg-[#007AFF] hover:shadow-[0_10px_20px_rgba(0,122,255,0.2)] active:scale-95"
            >
              Смотреть тарифы
            </a>
          </motion.div>
        </div>

        {/* Subtle Background Decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#007AFF]/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
      </motion.section>

      {/* Before/After Section */}
      <section className="py-24 md:py-32 bg-white px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[32px] md:text-[48px] font-bold text-[#1D1D1F] text-center mb-16 md:mb-24 leading-tight"
          >
            Пора перестать думать, <br className="hidden md:block" />
            что у тебя ничего не получится
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
            {/* Before Card */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-[#F5F5F7] p-8 md:p-12 rounded-[24px] shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
            >
              <h3 className="text-[24px] md:text-[28px] font-bold text-[#1D1D1F] mb-8 flex items-center gap-3">
                <span className="text-[#FF3B30]">❌</span> Сейчас
              </h3>
              <ul className="space-y-5 flex-1">
                {[
                  "Хочешь зарабатывать онлайн, но не знаешь с чего начать",
                  "Не можешь собрать упаковать свои знания в продукт",
                  "Кажется, что нужно больше опыта, больше аудитории",
                  "Думаешь \"у меня нет уникального опыта\"",
                  "Нет идей, как продавать свои знания",
                  "Боишься вести блог"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4 text-[#1D1D1F] text-[17px] md:text-[18px] leading-snug">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-[#FF3B30] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* After Card */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-[#F5F5F7] p-8 md:p-12 rounded-[24px] shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col border-2 border-transparent hover:border-[#34C759]/20"
            >
              <h3 className="text-[24px] md:text-[28px] font-bold text-[#1D1D1F] mb-8 flex items-center gap-3">
                <span className="text-[#34C759]">✅</span> После КОНСТРУКТОРА
              </h3>
              <ul className="space-y-5 flex-1">
                {[
                  "Понимаешь свою экспертность и знаешь, что продавать",
                  "Готовый продукт, который приносит деньги",
                  "Воронка, которая работает за тебя 24/7",
                  "Активные продажи без вложений в рекламу",
                  "Чёткий план действий на каждый день"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4 text-[#1D1D1F] text-[17px] md:text-[18px] leading-snug">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-[#34C759] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* For Whom Section */}
      <section className="py-24 md:py-32 bg-[#FAFAFA] px-6 overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-[32px] md:text-[48px] font-bold text-[#1D1D1F] leading-tight mb-4">
              КОНСТРУКТОР для тебя, если:
            </h2>
          </motion.div>

          <div className="max-w-[600px] mx-auto mb-20">
            <ul className="space-y-6">
              {[
                "Хочешь зарабатывать на своих знаниях, но не знаешь как начать",
                "Есть опыт в чём-то, но кажется, что это \"не то\" и \"никому не нужно\"",
                "Устал работать на дядю и хочешь свой доход без привязки к месту",
                "Пробовал разобраться сам, но не получил результат",
                "Не хочешь показывать лицо в блоге",
                "Нет денег на команду и рекламу",
                "Хочешь понятную систему вместо хаоса"
              ].map((item, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex items-start gap-4 text-[#1D1D1F] text-[18px] md:text-[20px] leading-snug"
                >
                  <span className="text-[#007AFF] font-bold text-[22px] leading-none mt-1">✓</span>
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="max-w-[600px] mx-auto text-center"
          >
            <h3 className="text-[20px] md:text-[24px] font-semibold text-[#86868B] mb-8">
              Это НЕ для тебя, если:
            </h3>
            <ul className="space-y-4 inline-block text-left">
              {[
                "Ищешь волшебную таблетку без действий",
                "Не готов уделять хотя бы 1 час в день",
                "Хочешь \"попробовать\" — а не сделать"
              ].map((item, idx) => (
                <li key={idx} className="text-[#86868B] text-[16px] md:text-[18px] flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86868B] opacity-50" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Brief Product Description Section */}
      <section className="py-24 md:py-32 bg-white px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16 md:mb-24"
          >
            <h2 className="text-[32px] md:text-[48px] font-bold text-[#1D1D1F] leading-tight mb-4">
              4 недели — от нуля до результата
            </h2>
            <p className="text-[18px] md:text-[20px] text-[#86868B] max-w-2xl mx-auto">
              Пошаговая система - в которой за тебя работает ИИ
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-20">
            {[
              { num: "01", title: "Фундамент", sub: "Пойми себя и свою аудиторию" },
              { num: "02", title: "Продукт", sub: "Собери свой продукт" },
              { num: "03", title: "Воронка", sub: "Построй систему продаж" },
              { num: "04", title: "Запуск", sub: "Получи первых клиентов" }
            ].map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-[#F5F5F7] p-8 rounded-[32px] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full"
              >
                <div className="text-[48px] md:text-[56px] font-bold text-[#007AFF] mb-6 leading-none">
                  {card.num}
                </div>
                <h3 className="text-[22px] md:text-[24px] font-bold text-[#1D1D1F] mb-3">
                  {card.title}
                </h3>
                <p className="text-[#86868B] text-[16px] md:text-[17px] leading-relaxed">
                  {card.sub}
                </p>
              </motion.div>
            ))}
          </div>

          {/* How it works features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap justify-center items-center gap-8 md:gap-12 py-8 border-t border-gray-100"
          >
            {[
              { icon: "💬", text: "Закрытый Telegram-чат" },
              { icon: "📝", text: "Текстовые уроки" },
              { icon: "✅", text: "Поддержка по вопросам" },
              { icon: "♾️", text: "Доступ навсегда" }
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <span className="text-[24px]">{feature.icon}</span>
                <span className="text-[16px] md:text-[18px] font-medium text-[#1D1D1F]">
                  {feature.text}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Author's Story Section */}
      <section className="py-24 md:py-32 bg-[#FAFAFA] px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 mb-20">
            {/* Text Content */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex-1 text-left"
            >
              <h2 className="text-[32px] md:text-[48px] font-bold text-[#1D1D1F] leading-tight mb-8">
                Полгода назад я был на твоём месте
              </h2>
              <div className="space-y-6 text-[18px] md:text-[20px] text-[#1D1D1F] leading-relaxed">
                <p className="font-semibold">Меня зовут Белый.</p>
                <p>Полгода назад я ничего не знал про нейросети и инфобизнес. Вообще ноль.</p>
                <p>Не было аудитории. Не было опыта в продажах. Не показывал лицо.</p>
                <p>Но я разобрался, как работает система. И за 2 недели создал свой первый продукт с помощью ИИ.</p>
              </div>
            </motion.div>

            {/* Visual Element */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/3 flex justify-center"
            >
              <div className="relative">
                <div className="text-[120px] md:text-[160px] select-none animate-float">🚀</div>
                <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 hidden md:block">
                  <p className="text-[14px] font-bold text-[#007AFF]">Белый</p>
                  <p className="text-[12px] text-[#86868B]">Автор системы</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16">
            {[
              { val: "1,5 млн ₽", label: "заработал с первого продукта" },
              { val: "2 недели", label: "от идеи до денег" },
              { val: "0 ₽", label: "вложений в рекламу" }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
                className="bg-white p-8 rounded-[24px] shadow-sm border border-gray-50 text-center hover:shadow-md transition-shadow"
              >
                <div className="text-[32px] md:text-[40px] font-bold text-[#007AFF] mb-2">
                  {stat.val}
                </div>
                <div className="text-[#86868B] text-[16px] md:text-[18px]">
                  {stat.val === "0 ₽" ? <span className="font-medium">{stat.label}</span> : stat.label}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Closing Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <p className="text-[18px] md:text-[22px] text-[#1D1D1F] leading-relaxed mb-4">
              Без команды. Без показа лица. Без миллиона подписчиков.
            </p>
            <p className="text-[20px] md:text-[24px] font-bold text-[#1D1D1F]">
              Я собрал систему, которая работает. <br className="hidden md:block" />
              Теперь делюсь ей в КОНСТРУКТОРЕ.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Detailed Program Section */}
      <section className="py-24 md:py-32 bg-[#FAFAFA] px-6 overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16 md:mb-24"
          >
            <h2 className="text-[32px] md:text-[48px] font-bold text-[#1D1D1F] leading-tight mb-4">
              Полная программа КОНСТРУКТОРА
            </h2>
            <div className="h-1 w-24 bg-[#007AFF] mx-auto rounded-full" />
          </motion.div>

          <div className="space-y-0 border-t border-[#E5E5E7]">
            {[
              {
                week: "НЕДЕЛЯ 1",
                title: "ФУНДАМЕНТ",
                subtitle: "Пойми себя и свою аудиторию",
                lessons: [
                  { id: "1.1", topic: "Как работать с нейросетями эффективно", result: "База работы с ИИ, понимание инструментов" },
                  { id: "1.2", topic: "Определение твоей экспертизы", result: "Чёткое понимание, в чём ты эксперт и что можешь продавать" },
                  { id: "1.3", topic: "Глубокий анализ целевой аудитории", result: "Портрет клиента, боли, желания, возражения" },
                  { id: "1.4", topic: "Форматы инфопродуктов: какой выбрать", result: "Выбор своего формата (наставничество / курс / клуб / гайд / услуга)" },
                  { id: "1.5", topic: "Позиционирование и уникальность", result: "Чем ты отличаешься, почему купят у тебя" }
                ],
                result: "Понимание своей экспертизы + портрет ЦА + выбранный формат продукта"
              },
              {
                week: "НЕДЕЛЯ 2",
                title: "СОЗДАНИЕ ПРОДУКТА",
                subtitle: "Собери свой продукт",
                lessons: [
                  { id: "2.1", topic: "Структура продукта: из чего он состоит", result: "Подробная программа/структура твоего продукта" },
                  { id: "2.2", topic: "Упаковка и оформление", result: "Название, описание, визуал, как это выглядит" },
                  { id: "2.3", topic: "Генерация контента для продукта", result: "Тексты уроков, материалы, скрипты" },
                  { id: "2.4", topic: "Создание дополнительных материалов", result: "Гайды, чек-листы, шаблоны для твоих учеников" },
                  { id: "2.5", topic: "Ценообразование и офферы", result: "Сколько стоит, какие тарифы, как упаковать предложение" }
                ],
                result: "Готовый продукт (или 80%) + упаковка + цена"
              },
              {
                week: "НЕДЕЛЯ 3",
                title: "ПРОДУКТОВАЯ ЛИНЕЙКА И ВОРОНКИ",
                subtitle: "Построй систему продаж",
                lessons: [
                  { id: "3.1", topic: "Продуктовая линейка: зачем и какая", result: "Понимание: нужен ли тебе лид-магнит, мини-продукт или нет" },
                  { id: "3.2", topic: "Создание лид-магнита (если нужен)", result: "Готовый лид-магнит" },
                  { id: "3.3", topic: "Создание мини-продукта (если нужен)", result: "Готовый tripwire" },
                  { id: "3.4", topic: "Типы воронок: обзор и выбор своей", result: "Понимание, какая воронка тебе подходит" },
                  { id: "3.5", topic: "Базовая настройка воронки", result: "Простая рабочая воронка под твой продукт" }
                ],
                result: "Продуктовая линейка + понимание своей воронки + базовая настройка"
              },
              {
                week: "НЕДЕЛЯ 4",
                title: "ПРОДВИЖЕНИЕ И ЗАПУСК",
                subtitle: "Запусти и получи первых клиентов",
                lessons: [
                  { id: "4.1", topic: "Стратегия продвижения", result: "Понимание, как и где продвигаться" },
                  { id: "4.2", topic: "Контент-план с помощью ИИ", result: "Готовый контент-план на месяц" },
                  { id: "4.3", topic: "Создание контента: рилсы, посты", result: "Скрипты, идеи, готовые единицы контента" },
                  { id: "4.4", topic: "Прогрев и продажи в блоге", result: "Как продавать через контент" },
                  { id: "4.5", topic: "План запуска и первые шаги", result: "Чёткий план действий на ближайший месяц" }
                ],
                result: "Контент-план + первый контент + план запуска"
              }
            ].map((item, idx) => (
              <ProgramAccordionItem 
                key={idx} 
                {...item} 
                isOpen={openWeek === idx} 
                onToggle={() => setOpenWeek(openWeek === idx ? -1 : idx)} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Tariffs Section */}
      <section id="tariffs" className="py-24 md:py-32 bg-[#FAFAFA] px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16 md:mb-24"
          >
            <h2 className="text-[32px] md:text-[48px] font-bold text-[#1D1D1F] leading-tight mb-4">
              Выбери свой формат
            </h2>
            <div className="h-1 w-24 bg-[#007AFF] mx-auto rounded-full" />
          </motion.div>

          <div className="flex flex-col md:flex-row items-center md:items-stretch justify-center gap-8 md:gap-6 lg:gap-8">
            {/* САМОСТОЯТЕЛЬНЫЙ */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="order-2 md:order-1 w-full max-w-[400px] bg-white rounded-[32px] p-8 md:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col border border-transparent"
            >
              <div className="mb-8">
                <h3 className="text-[20px] font-bold text-[#1D1D1F] mb-4">Самостоятельный</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-[32px] md:text-[40px] font-bold text-[#1D1D1F]">9 990 ₽</span>
                </div>
                <p className="text-[#86868B] text-[14px] mt-1">один раз • доступ навсегда</p>
              </div>

              <div className="space-y-8 flex-grow mb-10">
                <div>
                  <h4 className="text-[16px] font-bold text-[#1D1D1F] mb-3">Материалы</h4>
                  <ul className="space-y-2">
                    {[
                      "Полная система создания инфопродукта",
                      "Пошаговые инструкции на каждый этап",
                      "Все промпты для работы с ИИ",
                      "Чек-листы и рабочие материалы"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#86868B] text-[14px]">
                        <span className="text-[#34C759] shrink-0">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[16px] font-bold text-[#1D1D1F] mb-3">Что НЕ входит</h4>
                  <ul className="space-y-2">
                    {[
                      "Чат с участниками",
                      "Дополнительные бонусы",
                      "Обновления",
                      "Поддержка"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#86868B] text-[14px]">
                        <span className="text-[#FF3B30] shrink-0">❌</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[16px] font-bold text-[#1D1D1F] mb-2">Для кого</h4>
                  <p className="text-[#86868B] text-[14px] leading-relaxed">
                    Для самостоятельных, кто готов разбираться сам и хочет рабочую систему без лишнего
                  </p>
                </div>
              </div>

              <button className="w-full py-4 rounded-full bg-[#1D1D1F] text-white font-semibold transition-all hover:bg-[#007AFF] active:scale-95">
                Купить
              </button>
            </motion.div>

            {/* ПРОДВИНУТЫЙ (PRO) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 md:order-2 w-full max-w-[420px] bg-white rounded-[32px] p-8 md:p-10 shadow-[0_12px_40px_rgba(0,0,0,0.08)] flex flex-col border-2 border-[#007AFF] relative scale-105 md:scale-110 z-10"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#007AFF] text-white text-[12px] font-bold px-4 py-1 rounded-full uppercase tracking-wider whitespace-nowrap">
                Популярный
              </div>
              
              <div className="mb-8">
                <h3 className="text-[20px] font-bold text-[#1D1D1F] mb-4">Продвинутый</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-[32px] md:text-[40px] font-bold text-[#1D1D1F]">29 990 ₽</span>
                </div>
                <p className="text-[#86868B] text-[14px] mt-1">один раз • доступ навсегда</p>
              </div>

              <div className="space-y-6 flex-grow mb-10">
                <p className="text-[14px] font-bold text-[#1D1D1F]">Всё из тарифа "Самостоятельный", плюс:</p>

                <div>
                  <h4 className="text-[16px] font-bold text-[#1D1D1F] mb-2">Комьюнити</h4>
                  <ul className="space-y-2">
                    {[
                      "Закрытый чат с участниками",
                      "Общение, нетворкинг, поддержка от других"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#86868B] text-[14px]">
                        <span className="text-[#34C759] shrink-0">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[16px] font-bold text-[#1D1D1F] mb-2">Поддержка</h4>
                  <ul className="space-y-2">
                    {[
                      "Моя поддержка по вопросам в чате",
                      "Ответы на вопросы, помощь с затыками"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#86868B] text-[14px]">
                        <span className="text-[#34C759] shrink-0">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[16px] font-bold text-[#1D1D1F] mb-2">Дополнительные материалы</h4>
                  <ul className="space-y-2">
                    {[
                      "Библиотека промптов",
                      "Шаблоны (тексты, офферы, воронки)",
                      "Мини-курс \"Блог без лица\"",
                      "Другие бонусы"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#86868B] text-[14px]">
                        <span className="text-[#34C759] shrink-0">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[16px] font-bold text-[#1D1D1F] mb-2">Обновления</h4>
                  <ul className="space-y-2">
                    {[
                      "Все обновления системы",
                      "Новые материалы и бонусы"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#86868B] text-[14px]">
                        <span className="text-[#34C759] shrink-0">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[16px] font-bold text-[#1D1D1F] mb-1">Для кого</h4>
                  <p className="text-[#86868B] text-[14px] leading-relaxed">
                    Для тех, кто хочет поддержку, комьюнити и все бонусы
                  </p>
                </div>
              </div>

              <button className="w-full py-4 rounded-full bg-[#1D1D1F] text-white font-semibold transition-all hover:bg-[#007AFF] active:scale-95">
                Купить
              </button>
            </motion.div>

            {/* ЛИЧНАЯ РАБОТА */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-3 md:order-3 w-full max-w-[400px] bg-white rounded-[32px] p-8 md:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col border border-transparent"
            >
              <div className="mb-8">
                <h3 className="text-[20px] font-bold text-[#1D1D1F] mb-4">Личная работа</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-[32px] md:text-[40px] font-bold text-[#1D1D1F]">99 990 ₽</span>
                </div>
                <p className="text-[#86868B] text-[14px] mt-1">до результата • доступ навсегда</p>
              </div>

              <div className="space-y-6 flex-grow mb-10">
                <p className="text-[14px] font-bold text-[#1D1D1F]">Всё из тарифа "Продвинутый", плюс:</p>

                <div>
                  <h4 className="text-[16px] font-bold text-[#1D1D1F] mb-2">Личные созвоны</h4>
                  <ul className="space-y-2">
                    {[
                      "Регулярные созвоны со мной",
                      "Проверка работ на каждом этапе"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#86868B] text-[14px]">
                        <span className="text-[#34C759] shrink-0">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[16px] font-bold text-[#1D1D1F] mb-2">Индивидуальная работа</h4>
                  <ul className="space-y-2">
                    {[
                      "Лично разбираем тебя и твой опыт",
                      "Вместе подбираем продукт под тебя",
                      "Пошагово создаём продукт с ИИ",
                      "Разрабатываем стратегию продвижения",
                      "Собираем воронку",
                      "Запускаем систему в работу"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#86868B] text-[14px]">
                        <span className="text-[#34C759] shrink-0">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[16px] font-bold text-[#1D1D1F] mb-2">Сопровождение</h4>
                  <ul className="space-y-2">
                    {[
                      "Личный контроль на каждом шаге",
                      "Поддержка 24/7"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#86868B] text-[14px]">
                        <span className="text-[#34C759] shrink-0">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[16px] font-bold text-[#1D1D1F] mb-1">Для кого</h4>
                  <p className="text-[#86868B] text-[14px] leading-relaxed">
                    Для тех, кто хочет личное внимание, скорость и персональный подход
                  </p>
                </div>
              </div>

              <button className="w-full py-4 rounded-full bg-[#1D1D1F] text-white font-semibold transition-all hover:bg-[#007AFF] active:scale-95">
                Оставить заявку
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bonuses Section */}
      <section className="py-24 md:py-32 bg-white px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16 md:mb-24"
          >
            <h2 className="text-[32px] md:text-[48px] font-bold text-[#1D1D1F] leading-tight mb-4">
              Бонусы на тарифе PRO
            </h2>
            <p className="text-[18px] md:text-[20px] text-[#86868B] max-w-2xl mx-auto">
              Включены в стоимость
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
            {[
              {
                emoji: "🎬",
                title: "Блог без лица",
                items: [
                  "Варианты ведения блога без своего лица",
                  "ИИ-аватары (HeyGen и аналоги)",
                  "Цифровые персонажи и маскоты",
                  "Мультяшные персонажи",
                  "Клонирование голоса (ElevenLabs)",
                  "Примеры успешных блогов без лица"
                ]
              },
              {
                emoji: "📚",
                title: "Библиотека промптов",
                items: [
                  "Промпт для определения экспертизы",
                  "Промпт для анализа ЦА",
                  "Промпт для создания структуры продукта",
                  "Промпт для генерации контента",
                  "Промпт для контент-плана",
                  "И другие — полный набор"
                ]
              },
              {
                emoji: "📋",
                title: "Шаблоны и примеры",
                items: [
                  "Примеры разных форматов продуктов",
                  "Шаблоны воронок",
                  "Примеры лид-магнитов",
                  "Шаблоны продающих текстов"
                ]
              }
            ].map((bonus, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="bg-[#F5F5F7] p-8 md:p-10 rounded-[32px] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full"
              >
                <div className="text-[48px] md:text-[56px] mb-6 select-none">
                  {bonus.emoji}
                </div>
                <h3 className="text-[22px] md:text-[26px] font-bold text-[#1D1D1F] mb-6">
                  {bonus.title}
                </h3>
                <ul className="space-y-3 text-left flex-grow">
                  {bonus.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-[#86868B] text-[15px] md:text-[16px] leading-relaxed">
                      <span className="text-[#007AFF] mt-1.5 shrink-0">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 md:py-32 bg-[#FAFAFA] px-6 overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16 md:mb-24"
          >
            <h2 className="text-[32px] md:text-[48px] font-bold text-[#1D1D1F] leading-tight mb-4">
              Частые вопросы
            </h2>
            <div className="h-1 w-24 bg-[#007AFF] mx-auto rounded-full" />
          </motion.div>

          <div className="max-w-[700px] mx-auto">
            <FAQItem 
              question="Подойдёт ли, если я совсем новичок?" 
              answer="Да. КОНСТРУКТОР как раз для тех, кто начинает с нуля. Первая неделя — поиск твоей экспертности. Не нужен опыт, диплом или аудитория. Нужно только желание разобраться и делать." 
            />
            <FAQItem 
              question="Сколько времени нужно уделять?" 
              answer="1-2 часа в день достаточно. Можно больше — тогда быстрее дойдёшь до результата. Доступ к материалам навсегда, так что сможешь идти в своём темпе." 
            />
            <FAQItem 
              question="Что если у меня нет аудитории?" 
              answer="Большинство участников начинают с нуля. В 4-й неделе разбираем, как привлекать первых клиентов без вложений — через рилс, контент, бесплатные методы." 
            />
            <FAQItem 
              question="Можно ли зарабатывать без показа лица?" 
              answer="Да. Я сам заработал первые 1,5 млн без единого видео с лицом. В тарифе PRO есть отдельный бонус 'Блог без лица' — там вся система." 
            />
            <FAQItem 
              question="Когда я начну зарабатывать?" 
              answer="Зависит от тебя. Если делаешь всё по шагам — первые продажи реально получить уже на 4-й неделе. Но волшебных таблеток нет — нужно делать." 
            />
            <FAQItem 
              question="А вдруг у меня не получится?" 
              answer="Система проверена на мне и на других. Если делаешь — получается. Если застрял — на тарифе PRO есть поддержка и личный разбор." 
            />
            <FAQItem 
              question="Можно ли вернуть деньги?" 
              answer="Да, если понял, что это не для тебя — напиши в течение 3 дней после покупки. Вернём без вопросов." 
            />
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 md:py-32 bg-[#1D1D1F] px-6 overflow-hidden text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-[32px] md:text-[56px] font-bold leading-tight mb-6">
              Через 4 недели у тебя будет готовый продукт и первые деньги
            </h2>
            <p className="text-[18px] md:text-[22px] text-white/70 mb-12 max-w-2xl mx-auto">
              Или ты снова отложишь и через год будешь там же, где сейчас. Решать тебе.
            </p>
            
            <div className="flex flex-col items-center gap-4">
              <a 
                href="#tariffs"
                className="inline-block px-12 py-5 bg-white text-[#1D1D1F] text-[18px] md:text-[20px] font-bold rounded-full transition-all hover:bg-[#007AFF] hover:text-white active:scale-95"
              >
                Выбрать тариф
              </a>
              <p className="text-[14px] text-white/40">
                Доступ сразу после оплаты
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="py-10 bg-[#FAFAFA] px-6 text-center border-t border-[#E5E5E7]">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-6">
          {/* Social Links */}
          <div className="flex items-center gap-8">
            <a 
              href="https://t.me/your_telegram" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[14px] font-medium text-[#1D1D1F] transition-colors hover:text-[#007AFF]"
            >
              Telegram
            </a>
            <a 
              href="https://instagram.com/your_instagram" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[14px] font-medium text-[#1D1D1F] transition-colors hover:text-[#007AFF]"
            >
              Instagram
            </a>
          </div>

          {/* Legal Info */}
          <div className="text-[13px] text-[#86868B] leading-relaxed">
            ИП Иванов Иван Иванович, ИНН 123456789012
          </div>

          {/* Policy Links */}
          <div className="flex items-center gap-4 text-[13px] text-[#86868B]">
            <a href="#" className="transition-colors hover:text-[#007AFF]">Договор оферты</a>
            <span className="opacity-30">|</span>
            <a href="#" className="transition-colors hover:text-[#007AFF]">Политика конфиденциальности</a>
          </div>

          {/* Copyright */}
          <div className="text-[12px] text-[#86868B] opacity-60">
            © 2025 КОНСТРУКТОР. Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  );
}
