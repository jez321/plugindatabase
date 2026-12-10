
import Enzyme from 'enzyme';
import EnzymeAdapter from 'enzyme-adapter-react-16';

Enzyme.configure({ adapter: new EnzymeAdapter() });

// jest 27's jsdom environment no longer provides setImmediate (used by some tests)
if (typeof global.setImmediate === 'undefined') {
  // eslint-disable-next-line global-require
  global.setImmediate = require('timers').setImmediate;
}
