import { expect, test } from 'claude-code/testing'
import { short, tag } from './register'

test('model ids shorten to family and version', () => {
  expect(short('claude-opus-5-5')).toBe('opus 5.5')
  expect(short('claude-fable-5-2')).toBe('fable 5.2')
  expect(short('claude-haiku-5-5-20261101')).toBe('haiku 5.5')
  expect(short('claude-sonnet-5')).toBe('sonnet 5')
  expect(short('claude-opus-5-5[1m]')).toBe('opus 5.5[1m]')
  expect(short('gpt-x')).toBe('gpt-x')
})

test('the tag adds effort when there is one', () => {
  expect(tag('claude-opus-5-5', 'high')).toBe('[opus 5.5 · high]')
  expect(tag('claude-fable-5-2', 8000)).toBe('[fable 5.2 · 8000]')
  expect(tag('claude-haiku-5-5')).toBe('[haiku 5.5]')
})
