/**
 * FightTestService expertise-level tests (updated for multi-select shape).
 *
 * Covers:
 *   - DEFAULT includes expertiseLevels: []
 *   - read() validation: invalid values in the array are stripped; missing
 *     field defaults to []
 *   - round-trip: values survive write → read
 */
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { FightTestService } from '../services/FightTestService'
import { STORAGE_KEYS } from '../constants/storage'
import type { FightTest } from '../types/index'
import { EXPERTISE_LEVELS } from '../types/index'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeValidFightTest(overrides: Partial<FightTest> = {}): FightTest {
  return {
    id: 'adhoc',
    name: 'Adhoc',
    mode: null,
    targetLevels: [],
    categories: [],
    side: null,
    shuffleMode: 'Random',
    expertiseLevels: [],
    ...overrides,
  }
}

function storeRaw(obj: object): void {
  localStorage.setItem(STORAGE_KEYS.FIGHT_TEST, JSON.stringify(obj))
}

// ---------------------------------------------------------------------------
// DEFAULT fields
// ---------------------------------------------------------------------------

describe('FightTestService DEFAULT — expertiseLevels field', () => {
  it('DEFAULT.expertiseLevels is an empty array', () => {
    expect(FightTestService.DEFAULT.expertiseLevels).toEqual([])
  })
})

// ---------------------------------------------------------------------------
// read() validation
// ---------------------------------------------------------------------------

describe('FightTestService read() — expertiseLevels validation', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => vi.restoreAllMocks())

  it('preserves [] when stored value is []', () => {
    storeRaw(makeValidFightTest({ expertiseLevels: [] }))
    expect(FightTestService.read().expertiseLevels).toEqual([])
  })

  it.each(EXPERTISE_LEVELS)('preserves single valid level ["%s"]', (level) => {
    storeRaw(makeValidFightTest({ expertiseLevels: [level] }))
    expect(FightTestService.read().expertiseLevels).toEqual([level])
  })

  it('preserves multiple valid levels', () => {
    storeRaw(makeValidFightTest({ expertiseLevels: ['green', 'blue'] }))
    expect(FightTestService.read().expertiseLevels).toEqual(['green', 'blue'])
  })

  it('strips unrecognised values from the array', () => {
    storeRaw(makeValidFightTest({ expertiseLevels: ['green', 'purple' as never, 'blue'] }))
    expect(FightTestService.read().expertiseLevels).toEqual(['green', 'blue'])
  })

  it('defaults expertiseLevels to [] when field is absent from stored object', () => {
    const withoutNew = {
      id: 'adhoc', name: 'Adhoc', mode: null,
      targetLevels: [], categories: [], side: null, shuffleMode: 'Random',
    }
    storeRaw(withoutNew)
    expect(FightTestService.read().expertiseLevels).toEqual([])
  })

  it('defaults expertiseLevels to [] when stored value is not an array', () => {
    storeRaw(makeValidFightTest({ expertiseLevels: 'green' as never }))
    expect(FightTestService.read().expertiseLevels).toEqual([])
  })

  it('round-trips full selection of levels', () => {
    const ft = makeValidFightTest({ expertiseLevels: ['yellow', 'green', 'brown'] })
    FightTestService.write(ft)
    expect(FightTestService.read().expertiseLevels).toEqual(['yellow', 'green', 'brown'])
  })
})
