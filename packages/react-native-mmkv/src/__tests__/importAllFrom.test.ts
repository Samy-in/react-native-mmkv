import { createMMKV } from '..'

// Mirrors example/__tests__/MMKV.harness.ts "should import other keys properly"
it('imports all keys and values from another instance', () => {
  const source = createMMKV({ id: 'first-storage' })
  const target = createMMKV({ id: 'second-storage' })
  source.clearAll()
  target.clearAll()

  source.set('key1', 'value1')
  source.set('key2', 42)
  source.set('key3', true)

  expect(target.importAllFrom(source)).toBe(3)
  expect(target.getAllKeys().length).toBe(3)
  expect(target.getString('key1')).toBe('value1')
  expect(target.getNumber('key2')).toBe(42)
  expect(target.getBoolean('key3')).toBe(true)
})
