'use client'

import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { useTranslations } from 'next-intl'

const COUNTRIES_EN = ['Kazakhstan', 'Uzbekistan', 'Kyrgyzstan', 'Tajikistan', 'Turkmenistan',
  'Afghanistan', 'Azerbaijan', 'Georgia', 'United Arab Emirates', 'Saudi Arabia',
  'Iraq', 'Iran', 'Turkey', 'Other']
const COUNTRIES_RU = ['Казахстан', 'Узбекистан', 'Кыргызстан', 'Таджикистан', 'Туркменистан',
  'Афганистан', 'Азербайджан', 'Грузия', 'ОАЭ', 'Саудовская Аравия',
  'Ирак', 'Иран', 'Турция', 'Другое']

interface ContactFormProps {
  locale: 'en' | 'ru'
}

export function ContactForm({ locale }: ContactFormProps) {
  const t = useTranslations('contact')
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const countries = locale === 'ru' ? COUNTRIES_RU : COUNTRIES_EN
  const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
  const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
  const canSend = Boolean(service && template && publicKey)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!service || !template || !publicKey) return
    const form = e.currentTarget
    setStatus('sending')
    try {
      await emailjs.sendForm(service, template, form, publicKey)
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (!canSend) {
    return (
      <p className="text-sm leading-6 text-slate-300">
        {locale === 'en'
          ? 'Use the WhatsApp or email links on this page to send your inquiry.'
          : 'Чтобы отправить запрос, воспользуйтесь ссылкой на WhatsApp или электронную почту на этой странице.'}
      </p>
    )
  }

  if (status === 'success') {
    return (
      <div role="status" className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center text-emerald-400">
        <div className="text-xl mb-1">✓</div>
        <p className="font-medium">{t('success')}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="inquiry-from_name" className="mb-1.5 block text-sm font-medium text-slate-200">
          {t('name')}
        </label>
        <input
          required
          id="inquiry-from_name"
          name="from_name"
          className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/20"
        />
      </div>
      <div>
        <label htmlFor="inquiry-company" className="mb-1.5 block text-sm font-medium text-slate-200">
          {t('company')}
        </label>
        <input
          required
          id="inquiry-company"
          name="company"
          className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/20"
        />
      </div>
      <div>
        <label htmlFor="inquiry-country" className="mb-1.5 block text-sm font-medium text-slate-200">
          {t('country')}
        </label>
        <select
          required
          id="inquiry-country"
          name="country"
          className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-slate-300 focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/20"
        >
          <option value="" className="bg-slate-900 text-slate-500">{t('country')}</option>
          {countries.map((c) => <option key={c} value={c} className="bg-slate-900 text-slate-200">{c}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="inquiry-product" className="mb-1.5 block text-sm font-medium text-slate-200">
          {t('product')}
        </label>
        <input
          id="inquiry-product"
          name="product"
          className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/20"
        />
      </div>
      <div>
        <label htmlFor="inquiry-quantity" className="mb-1.5 block text-sm font-medium text-slate-200">
          {t('quantity')}
        </label>
        <input
          id="inquiry-quantity"
          name="quantity"
          className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/20"
        />
      </div>
      <div>
        <label htmlFor="inquiry-reply_to" className="mb-1.5 block text-sm font-medium text-slate-200">
          {t('email')}
        </label>
        <input
          required
          id="inquiry-reply_to"
          name="reply_to"
          type="email"
          className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/20"
        />
      </div>
      <div>
        <label htmlFor="inquiry-message" className="mb-1.5 block text-sm font-medium text-slate-200">
          {t('message')}
        </label>
        <textarea
          required
          id="inquiry-message"
          name="message"
          rows={4}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/20"
        />
      </div>
      {status === 'error' && (
        <p role="alert" className="text-sm text-rose-400">{t('error')}</p>
      )}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full rounded-xl bg-yellow-400 py-3 font-semibold text-slate-900 shadow-lg hover:bg-yellow-300 disabled:opacity-60 disabled:cursor-not-allowed transition"
      >
        {status === 'sending' ? t('sending') : t('submit')}
      </button>
    </form>
  )
}
