// @ts-nocheck
import Image from 'next/image';
import Footer from '@/components/shared/Footer';
import Header from '@/components/shared/Header';
import Link from 'next/link';
import { Button } from '@/components/shared/ui/button';
import {
  LandingPrimaryTextCtaSection,
  LandingSocialProof,
  LandingProductSteps,
  LandingProductFeature,
  LandingFeatureList,
  LandingFaqCollapsibleSection,
  LandingProductFeaturesGrid,
  LandingSaleCtaSection,
  LandingNewsletterSection,
  LandingWavesCtaBg,
  LandingLeadingPill,
} from '@/components/landing';

export default function Page() {
  const socialProofAvatars = [
    { imageSrc: '/static/images/people/1.webp', name: 'Алексей Петров' },
    { imageSrc: '/static/images/people/2.webp', name: 'Ирина Смирнова' },
    { imageSrc: '/static/images/people/3.webp', name: 'Дмитрий Иванов' },
    { imageSrc: '/static/images/people/4.webp', name: 'Ольга Козлова' },
    { imageSrc: '/static/images/people/5.webp', name: 'Михаил Соколов' },
  ];

  const featureItems = [
    {
      title: 'Экономия времени и денег',
      description:
        'Наши услуги помогут сократить расходы на логистику и таможенные процедуры до 30%.',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-wallet"
        >
          <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4" />
          <path d="M4 6v12c0 1.1.9 2 2 2h14v-4" />
          <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
        </svg>
      ),
    },
    {
      title: 'Отсутствие задержек и штрафов',
      description:
        'Правильная документация и таможенное оформление исключают задержки и штрафы на границе.',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-shield-check"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
    {
      title: 'Прозрачные расчёты',
      description:
        'Фиксированные тарифы без скрытых платежей. Вы точно знаете, за что платите.',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-calculator"
        >
          <rect width="16" height="20" x="4" y="2" rx="2" />
          <line x1="8" x2="16" y1="6" y2="6" />
          <line x1="16" x2="16" y1="14" y2="18" />
          <path d="M8 14h.01" />
          <path d="M12 14h.01" />
          <path d="M8 18h.01" />
          <path d="M12 18h.01" />
        </svg>
      ),
    },
  ];

  const faqItems = [
    {
      question: 'Сколько это стоит?',
      answer:
        'Стоимость услуг зависит от объема и характера груза. Мы предлагаем различные тарифные планы, начиная от базового пакета документации до полного цикла логистики под ключ. Свяжитесь с нами для получения индивидуального расчета.',
    },
    {
      question: 'Какие документы нужны для экспорта в ЕС?',
      answer:
        'Для экспорта в ЕС требуются: инвойс, упаковочный лист, сертификат происхождения, транспортные документы, таможенная декларация, а также специфические сертификаты в зависимости от типа продукции. Наши специалисты подготовят полный пакет необходимых документов.',
    },
    {
      question: 'Как быстро вы работаете?',
      answer:
        'Сроки подготовки документации занимают от 1 до 3 рабочих дней. Полный цикл от подготовки документов до доставки товара в страну назначения в среднем составляет от 7 до 14 дней в зависимости от направления и типа товара.',
    },
    {
      question: 'Работаете ли вы с малыми объемами?',
      answer:
        'Да, мы работаем с клиентами любого масштаба. Для малых объемов у нас есть специальные решения, включая консолидацию грузов, что делает логистику более доступной для небольшого бизнеса.',
    },
    {
      question: 'Какие страны ЕС вы покрываете?',
      answer:
        'Мы обеспечиваем логистические услуги по всем 27 странам Европейского Союза. Наиболее частые направления включают Польшу, Германию, Литву, Латвию, Эстонию, Чехию и Словакию.',
    },
    {
      question: 'Что делать, если возникли проблемы с таможней?',
      answer:
        'В случае возникновения любых сложностей с таможенным оформлением, наши специалисты немедленно приступают к их решению. У нас есть опыт работы с различными нестандартными ситуациями, и мы обеспечиваем поддержку на всех этапах.',
    },
  ];

  return (
    <>
      {/* Header */}
      <Header className="mb-4" />

      {/* Hero Section */}
      <LandingPrimaryTextCtaSection
        leadingComponent={
          <LandingLeadingPill
            text="Логистика для бизнеса"
            borderVariant="primary"
            textVariant="primary"
          />
        }
        titleComponent={
          <h1 className="text-4xl font-semibold leading-tight md:leading-tight md:text-5xl max-w-sm sm:max-w-none">
            Легкий выход на рынок ЕС для вашего{' '}
            <span className="font-medium inline-block md:leading-12 px-2 md:px-4 py-1 md:py-2 bg-primary-500/20">
              бизнеса
            </span>
          </h1>
        }
        description="Полный цикл логистики под ключ — мы занимаемся всем, вы растёте."
        textPosition="center"
        effectComponent={<LandingWavesCtaBg variant="primary" />}
      >
        <Button size="xl" asChild>
          <Link href="/contact">Начать экспорт сейчас</Link>
        </Button>
        <Button variant="outlinePrimary" size="xl" asChild>
          <Link href="/services">Узнать больше</Link>
        </Button>

        <LandingSocialProof
          className="mt-6 w-full flex justify-center"
          avatarItems={socialProofAvatars}
          numberOfUsers={100}
          suffixText="клиентов"
          showRating={true}
        />
      </LandingPrimaryTextCtaSection>

      {/* How It Works Section */}
      <LandingProductSteps
        id="services"
        title="Как мы работаем"
        description="Обеспечиваем полный цикл поддержки вашего экспорта"
        withBackground
        variant="primary"
        display="list"
      >
        <LandingProductFeature
          title="1. Оформление документов"
          description="Подготовим весь пакет документов согласно требованиям ЕС и международным стандартам."
          imageSrc="/static/images/1755280121013-image_0.png"
          imageAlt="Документы для экспорта"
          imagePosition="right"
          imageShadow="soft"
        />
        <LandingProductFeature
          title="2. Таможенное оформление"
          description="Проведем таможенное оформление без задержек, штрафов и дополнительных расходов."
          imageSrc="/static/images/1755280120240-image_1.png"
          imageAlt="Таможенное оформление"
          imagePosition="left"
          imageShadow="soft"
        />
        <LandingProductFeature
          title="3. Сертификация"
          description="Оформим все необходимые сертификаты соответствия стандартам ЕС для вашей продукции."
          imageSrc="/static/images/1755280120994-image_2.png"
          imageAlt="Сертификация товаров"
          imagePosition="right"
          imageShadow="soft"
        />
        <LandingProductFeature
          title="4. Доставка"
          description="Организуем транспортировку вашего груза от склада до конечного пункта назначения в ЕС."
          imageSrc="/static/images/1755280120266-image_3.png"
          imageAlt="Доставка товаров"
          imagePosition="left"
          imageShadow="soft"
        />
      </LandingProductSteps>

      {/* Benefits Section */}
      <LandingFeatureList
        title="Преимущества работы с LogicTrade Solution"
        description="Мы берем на себя все сложности логистического процесса, чтобы вы могли сфокусироваться на развитии вашего бизнеса"
        featureItems={featureItems}
        withBackground
        withBackgroundGlow
        variant="secondary"
        backgroundGlowVariant="secondary"
      />

      {/* Features Section */}
      <LandingProductFeaturesGrid
        title="Наши услуги"
        description="Комплексные решения для вашего экспортного бизнеса"
        withBackground
        variant="primary"
      >
        <LandingProductFeature
          title="Подготовка документации"
          description="Полный пакет документов для беспроблемного пересечения границы и соответствия требованиям ЕС."
          imageSrc="/static/images/1755280121900-image_4.png"
          imageAlt="Подготовка документации"
          imagePosition="center"
          imageShadow="soft"
        />
        <LandingProductFeature
          title="Таможенное оформление"
          description="Профессиональное таможенное сопровождение, минимизирующее риски и задержки при экспорте."
          imageSrc="/static/images/1755280120284-image_5.png"
          imageAlt="Таможенное оформление"
          imagePosition="center"
          imageShadow="soft"
        />
        <LandingProductFeature
          title="Сертификация продукции"
          description="Получение всех необходимых сертификатов для свободного обращения вашей продукции на рынке ЕС."
          imageSrc="/static/images/1755280121445-image_6.png"
          imageAlt="Сертификация продукции"
          imagePosition="center"
          imageShadow="soft"
        />
      </LandingProductFeaturesGrid>

      {/* Calculator/Savings Section */}
      <LandingSaleCtaSection
        title="Узнайте вашу выгоду с LogicTrade Solution"
        description="Экономьте до 30% на логистических расходах и избегайте непредвиденных задержек при экспорте в ЕС"
        withBackground
        withBackgroundGlow
        variant="secondary"
        backgroundGlowVariant="secondary"
      >
        <Button size="xl" asChild>
          <Link href="/contact">Рассчитать экономию</Link>
        </Button>
        <Button variant="outlinePrimary" size="xl" asChild>
          <Link href="/about">Подробнее о тарифах</Link>
        </Button>
      </LandingSaleCtaSection>

      {/* FAQ Section */}
      <LandingFaqCollapsibleSection
        title="Часто задаваемые вопросы"
        description="Ответы на популярные вопросы о нашей работе"
        faqItems={faqItems}
        withBackground
        variant="primary"
      />

      {/* Press Social Proof Section */}
      <div className="container-wide p-12 w-full flex flex-wrap items-center justify-center gap-6 dark:invert">
        <p className="w-full text-center text-sm opacity-70 dark:invert">
          Нам доверяют
        </p>
        <Image
          src="/static/images/outlets/hubspot.svg"
          alt="Hubspot"
          width={300}
          height={300}
          className="w-auto h-8"
        />
        <Image
          src="/static/images/outlets/product-hunt.svg"
          alt="Product Hunt"
          width={300}
          height={300}
          className="w-auto h-9"
        />
        <Image
          src="/static/images/outlets/stripe.svg"
          alt="Stripe"
          width={300}
          height={300}
          className="w-auto h-9"
        />
        <Image
          src="/static/images/outlets/shopify.svg"
          alt="Shopify"
          width={300}
          height={300}
          className="w-auto h-8"
        />
      </div>

      {/* Contact Section */}
      <LandingNewsletterSection
        id="contact"
        title="Получите консультацию"
        description="Заполните форму ниже, и наш специалист свяжется с вами в течение 1 рабочего дня"
        buttonLabel="Отправить запрос"
        placeholderLabel="Ваш email"
        inputLabel="Email"
        textPosition="center"
        withBackground
        variant="secondary"
      >
        <p className="text-sm text-center mt-2">
          Мы уважаем вашу приватность и не передаем данные третьим лицам.
        </p>
      </LandingNewsletterSection>

      {/* Footer */}
      <Footer className="mt-8" />
    </>
  );
}
