'use strict';
const { required, positive, oneOf } = require('../src/lib/validate');

check(required('x', 'a') === 'x', 'required passes non-empty');
try { required('', 'a'); check(false, 'required should throw'); } catch (e) { /* ok */ }
check(positive(3, 'n') === 3, 'positive passes');
try { positive(0, 'n'); check(false, 'positive should throw'); } catch (e) { /* ok */ }
check(oneOf('a', ['a', 'b'], 'x') === 'a', 'oneOf passes');
try { oneOf('z', ['a'], 'x'); check(false, 'oneOf should throw'); } catch (e) { /* ok */ }
