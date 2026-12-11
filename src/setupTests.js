
import Enzyme from 'enzyme';
import EnzymeAdapter from '@cfaester/enzyme-adapter-react-18';

Enzyme.configure({ adapter: new EnzymeAdapter() });

// jest 27's jsdom environment no longer provides setImmediate (used by some tests)
if (typeof global.setImmediate === 'undefined') {
  // eslint-disable-next-line global-require
  global.setImmediate = require('timers').setImmediate;
}
