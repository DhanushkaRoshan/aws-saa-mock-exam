/*
 * Question bank loader.
 *
 * Each file in js/questions/ calls QB.add(domain, prefix, rows) with rows in a compact form:
 *   ["Question text", ["Option A", "Option B", ...], answer, "Explanation"]
 * answer is a number (single answer, index into options) or an array of
 * numbers (multiple response, e.g. [0, 3] = "Choose TWO").
 */
(function (global) {
  'use strict';
  var counters = {};

  function pad(n) {
    return ('000' + n).slice(-4);
  }

  global.QB = {
    questions: [],
    add: function (domain, prefix, rows) {
      var list = this.questions;
      rows.forEach(function (r) {
        counters[prefix] = (counters[prefix] || 0) + 1;
        var multi = Array.isArray(r[2]);
        list.push({
          id: prefix + '-' + pad(counters[prefix]),
          domain: domain,
          q: r[0],
          options: r[1],
          answer: multi ? r[2].slice() : [r[2]],
          multi: multi,
          explanation: r[3] || ''
        });
      });
    }
  };
})(window);
