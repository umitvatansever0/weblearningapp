'use client'

import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { normalizeSentence, pick } from '@/course/check'
import { l } from '@/course/l10n'
import type { Roleplay } from '@/course/types'
import { useSpeech } from './speech'

const labels = {
  customer: l('Customer', 'Müşteri', 'Kunde'),
  listen: l('Listen', 'Dinle', 'Anhören'),
  write: l('Write your reply', 'Yanıtını yaz', 'Schreib deine Antwort'),
  check: l('Check answer', 'Yanıtı kontrol et', 'Antwort prüfen'),
  retry: l('Try again.', 'Tekrar dene.', 'Versuch es noch einmal.'),
  correct: l('Correct. The verb comes last in this clause.', 'Doğru. Bu yan cümlede fiil sonda.', 'Richtig. In diesem Nebensatz steht das Verb am Ende.'),
  solution: l('Show model answer', 'Örnek yanıtı göster', 'Musterlösung anzeigen'),
  restart: l('Replay role-play', 'Rol yapmayı yeniden başlat', 'Rollenspiel wiederholen'),
}

export function RoleplayExercise({ scenario, locale }: { scenario: Roleplay; locale: string }) {
  const { supported, speak } = useSpeech()
  const [reply, setReply] = useState<Roleplay['turns'][string]['replies'][number] | null>(null)
  const [answer, setAnswer] = useState('')
  const [result, setResult] = useState<'correct' | 'hint' | null>(null)
  const [attempts, setAttempts] = useState(0)
  const lineRef = useRef<HTMLParagraphElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const turn = scenario.turns[reply?.next ?? scenario.start]
  const { writing } = scenario
  const model = `${writing.stem.replace('…', writing.answer)}.`

  useEffect(() => {
    if (reply) lineRef.current?.focus()
  }, [reply])

  function checkAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!answer.trim()) return
    const submitted = normalizeSentence(answer)
    const correct = submitted === normalizeSentence(writing.answer) || submitted === normalizeSentence(model)
    setResult(correct ? 'correct' : 'hint')
    setAttempts((count) => count + 1)
  }

  function restart() {
    setReply(null)
    setAnswer('')
    setResult(null)
    setAttempts(0)
    titleRef.current?.focus()
  }

  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-4 sm:p-6 dark:border-neutral-700 dark:bg-neutral-900" aria-labelledby="roleplay-title">
      <h3 id="roleplay-title" ref={titleRef} tabIndex={-1} className="text-xl font-semibold">{pick(scenario.title, locale)}</h3>
      <p>{pick(scenario.setup, locale)}</p>
      {reply && (
        <div className="rounded-xl border border-gray-200 p-3 text-sm dark:border-neutral-700">
          <p lang="de" className="font-medium">{reply.text}</p>
          <p role="status" className="mt-1">{pick(reply.feedback, locale)}</p>
        </div>
      )}
      <div className="rounded-xl bg-white p-4 dark:bg-neutral-800">
        <p className="text-sm font-semibold">{pick(labels.customer, locale)}</p>
        <p ref={lineRef} tabIndex={-1} lang="de" className="mt-1 text-lg">{turn.line}</p>
        {supported && (
          <button type="button" onClick={() => speak(turn.line)} className="mt-2 min-h-11 rounded-lg px-2 text-sm underline underline-offset-4">
            {pick(labels.listen, locale)}
          </button>
        )}
      </div>
      {turn.replies.length > 0 ? (
        <ul className="flex flex-col gap-2" lang="de">
          {turn.replies.map((option) => (
            <li key={option.text}>
              <button type="button" onClick={() => setReply(option)} className="min-h-11 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-left hover:border-gray-900 dark:border-neutral-600 dark:bg-neutral-800 dark:hover:border-gray-100">
                {option.text}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <form onSubmit={checkAnswer} className="flex flex-col gap-3">
          <label htmlFor="roleplay-answer" className="font-semibold">{pick(labels.write, locale)}</label>
          <p id="roleplay-prompt">{pick(writing.prompt, locale)}</p>
          <p lang="de" className="font-medium">{writing.stem}</p>
          <input id="roleplay-answer" aria-describedby="roleplay-prompt roleplay-feedback" lang="de" type="text" autoComplete="off" value={answer} onChange={(event) => {
            setAnswer(event.target.value)
            setResult(null)
          }} maxLength={200} className="min-h-11 w-full rounded-lg border border-gray-300 bg-white px-3 dark:border-neutral-600 dark:bg-neutral-800" />
          <div id="roleplay-feedback" role="status" className="text-sm">
            {result === 'hint' && <p>{pick(labels.retry, locale)} {pick(writing.hint, locale)}</p>}
            {result === 'correct' && <p>{pick(labels.correct, locale)} <span lang="de">{model}</span></p>}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" disabled={!answer.trim() || result === 'correct'} className="min-h-11 rounded-full bg-gray-900 px-4 py-2 font-medium text-white disabled:opacity-50 dark:bg-gray-100 dark:text-gray-900">
              {pick(labels.check, locale)}
            </button>
            <button type="button" onClick={restart} className="min-h-11 px-2 text-sm underline underline-offset-4">
              {pick(labels.restart, locale)}
            </button>
          </div>
          {attempts >= 2 && result !== 'correct' && (
            <details className="text-sm">
              <summary className="cursor-pointer py-2">{pick(labels.solution, locale)}</summary>
              <p lang="de">{model}</p>
            </details>
          )}
        </form>
      )}
    </section>
  )
}
