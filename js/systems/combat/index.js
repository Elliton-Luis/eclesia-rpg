import { attacks } from './attacks.js';
import { damage } from './damage.js';
import { skills } from './skills.js';
import { blessings } from './blessings.js';

export const combat = { ...attacks, ...damage, ...skills, ...blessings };
