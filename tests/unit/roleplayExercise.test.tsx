import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { RoleplayExercise } from '@/components/course/RoleplayExercise'
import { DELIVERY_ROLEPLAY } from '@/course/b1/lieferung-roleplay'

function choose(text: string) {
  fireEvent.click(screen.getByRole('button', { name: text }))
}

describe('late delivery role-play', () => {
  it('asks for missing details, then gives a hint and accepts a corrected reply', () => {
    render(<RoleplayExercise scenario={DELIVERY_ROLEPLAY} locale="de" />)

    choose('Ich komme leider später.')
    expect(screen.getByText('Wann genau kann ich mit Ihnen rechnen?')).toHaveFocus()
    choose('Ich bin gegen 15 Uhr bei Ihnen. Passt das für Sie?')
    choose('Ja, ich melde mich.')
    expect(screen.getByText('Rufen Sie mich an oder schicken Sie mir eine Nachricht?')).toHaveFocus()
    choose('Ich rufe Sie zehn Minuten vorher an.')

    const input = screen.getByRole('textbox', { name: 'Schreib deine Antwort' })
    fireEvent.change(input, { target: { value: 'ich stehe im Stau' } })
    choose('Antwort prüfen')
    expect(screen.getByText(/Nach „weil“ steht das konjugierte Verb/)).toBeVisible()
    expect(input).toHaveValue('ich stehe im Stau')
    expect(screen.queryByText('Musterlösung anzeigen')).not.toBeInTheDocument()

    fireEvent.change(input, { target: { value: 'ich im Stau stehe' } })
    choose('Antwort prüfen')
    expect(screen.getByText('Ich komme später, weil ich im Stau stehe.')).toBeVisible()
  })

  it('takes the shorter branch when the reply includes the new time and can restart', () => {
    render(<RoleplayExercise scenario={DELIVERY_ROLEPLAY} locale="tr" />)

    choose('Leider schaffe ich es erst gegen 15 Uhr. Passt das für Sie?')
    expect(screen.getByText('15 Uhr passt. Könnten Sie mich kurz vorher anrufen?')).toHaveFocus()
    expect(screen.queryByText('Wann genau kann ich mit Ihnen rechnen?')).not.toBeInTheDocument()
    choose('Ja, gern. Ich rufe Sie zehn Minuten vorher an.')
    choose('Rol yapmayı yeniden başlat')
    expect(screen.getByText('Guten Tag. Schaffen Sie es mit der Lieferung bis 14 Uhr?')).toBeVisible()
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })
})
