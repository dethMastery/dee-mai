import type { iChoice } from '#/modules/interfaces/choice'

import { positive } from './yes'
import { negative } from './no'

export const choices: Array<iChoice> = [...positive, ...negative]
