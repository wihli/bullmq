/**
 * A processor file that returns execArgv for testing.
 */
'use strict';

module.exports = function (/*job*/) {
  return { execArgv: process.execArgv };
};
