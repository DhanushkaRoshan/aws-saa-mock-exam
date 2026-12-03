(function () {
  'use strict';

  // SAA-C03 domain weights: 30% / 26% / 24% / 20% of 65 questions.
  var DOMAINS = [
    { key: 'Secure', name: 'Design Secure Architectures', count: 20 },
    { key: 'Resilient', name: 'Design Resilient Architectures', count: 17 },
    { key: 'Performance', name: 'Design High-Performing Architectures', count: 15 },
    { key: 'Cost', name: 'Design Cost-Optimized Architectures', count: 13 }
  ];
  var EXAM_QUESTIONS = 65;
  var EXAM_MINUTES = 130;
  var PASS_SCORE = 720;
  var STORE_KEY = 'saaMockExam.v1';
  var NUM_WORDS = ['ZERO', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE'];
  var LETTERS = 'ABCDEFGH';

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function range(n) {
    var r = [];
    for (var i = 0; i < n; i++) r.push(i);
    return r;
  }

  function numSort(a, b) { return a - b; }

  angular.module('mockExam', [])
    .filter('clock', function () {
      return function (sec) {
        sec = Math.max(0, Math.floor(sec || 0));
        var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
        return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
      };
    })
    .controller('ExamCtrl', ['$scope', '$interval', '$window', '$document', function ($scope, $interval, $window, $document) {
      var vm = this;
      var bank = ($window.QB && $window.QB.questions) || [];
      var byId = {};
      var timer = null;

      bank.forEach(function (q) { byId[q.id] = q; });

      vm.domains = DOMAINS;
      vm.config = { questions: EXAM_QUESTIONS, minutes: EXAM_MINUTES, pass: PASS_SCORE };
      vm.bankSize = bank.length;
      vm.domainCounts = {};
      DOMAINS.forEach(function (d) {
        vm.domainCounts[d.key] = bank.filter(function (q) { return q.domain === d.key; }).length;
      });

      vm.view = 'start';
      vm.state = null;      // persisted attempt state
      vm.items = [];        // questions of the current attempt
      vm.navFilter = 'all'; // all | incomplete | flagged
      vm.showTimer = true;
      vm.remaining = 0;

      // ---------- persistence ----------
      function save() {
        try { $window.localStorage.setItem(STORE_KEY, angular.toJson(vm.state)); } catch (e) { /* storage unavailable */ }
      }

      function load() {
        try { return JSON.parse($window.localStorage.getItem(STORE_KEY)); } catch (e) { return null; }
      }

      function buildItems(state) {
        return state.ids.map(function (id, i) {
          var q = byId[id];
          return { q: q, order: state.orders[i], need: q.answer.length, num: i + 1 };
        });
      }

      // ---------- exam setup ----------
      function pickQuestions() {
        var chosen = [], used = {};
        DOMAINS.forEach(function (d) {
          shuffle(bank.filter(function (q) { return q.domain === d.key; }))
            .slice(0, d.count)
            .forEach(function (q) { chosen.push(q); used[q.id] = true; });
        });
        if (chosen.length < EXAM_QUESTIONS) {
          shuffle(bank.filter(function (q) { return !used[q.id]; }))
            .slice(0, EXAM_QUESTIONS - chosen.length)
            .forEach(function (q) { chosen.push(q); });
        }
        return shuffle(chosen);
      }

      vm.start = function () {
        if (!bank.length) { $window.alert('No questions were loaded.'); return; }
        var qs = pickQuestions();
        var now = Date.now();
        vm.state = {
          ids: qs.map(function (q) { return q.id; }),
          orders: qs.map(function (q) { return shuffle(range(q.options.length)); }),
          answers: {},
          flags: {},
          current: 0,
          startedAt: now,
          endsAt: now + EXAM_MINUTES * 60000,
          finishedAt: null,
          timedOut: false
        };
        vm.items = buildItems(vm.state);
        vm.navFilter = 'all';
        vm.result = null;
        save();
        enterExam();
      };

      vm.resume = function () { enterExam(); };

      function enterExam() {
        vm.view = 'exam';
        startTimer();
        scrollTop();
      }

      // ---------- timer ----------
      function tick() {
        vm.remaining = Math.max(0, Math.round((vm.state.endsAt - Date.now()) / 1000));
        if (vm.remaining <= 0) vm.finish(true);
      }

      function startTimer() {
        stopTimer();
        tick();
        timer = $interval(tick, 1000);
      }

      function stopTimer() {
        if (timer) { $interval.cancel(timer); timer = null; }
      }

      vm.toggleTimer = function () { vm.showTimer = !vm.showTimer; };

      // ---------- answering ----------
      vm.current = function () { return vm.items[vm.state.current]; };

      vm.letter = function (k) { return LETTERS.charAt(k); };

      vm.chooseText = function (item) {
        if (item.need < 2 || /\((choose|select) /i.test(item.q.q)) return '';
        return '(Select ' + (NUM_WORDS[item.need] || item.need) + '.)';
      };

      vm.isSelected = function (i, orig) {
        var a = vm.state.answers[i];
        return !!a && a.indexOf(orig) !== -1;
      };

      vm.isDisabled = function (orig) {
        var i = vm.state.current, item = vm.items[i];
        var a = vm.state.answers[i] || [];
        return item.need > 1 && a.indexOf(orig) === -1 && a.length >= item.need;
      };

      vm.choose = function (orig) {
        var i = vm.state.current, item = vm.items[i];
        var a = (vm.state.answers[i] || []).slice();
        if (item.need === 1) {
          a = [orig];
        } else {
          var k = a.indexOf(orig);
          if (k !== -1) a.splice(k, 1);
          else if (a.length < item.need) a.push(orig);
          else return;
        }
        if (a.length) vm.state.answers[i] = a; else delete vm.state.answers[i];
        save();
      };

      vm.isAnswered = function (i) {
        var a = vm.state.answers[i];
        return !!a && a.length === vm.items[i].need;
      };

      vm.toggleFlag = function () {
        var i = vm.state.current;
        if (vm.state.flags[i]) delete vm.state.flags[i]; else vm.state.flags[i] = true;
        save();
      };

      vm.answeredCount = function () {
        var n = 0;
        for (var i = 0; i < vm.items.length; i++) if (vm.isAnswered(i)) n++;
        return n;
      };

      vm.flaggedCount = function () { return Object.keys(vm.state.flags).length; };

      // ---------- navigation ----------
      function matches(i) {
        if (vm.navFilter === 'incomplete') return !vm.isAnswered(i);
        if (vm.navFilter === 'flagged') return !!vm.state.flags[i];
        return true;
      }

      function findFrom(start, step) {
        for (var i = start; i >= 0 && i < vm.items.length; i += step) if (matches(i)) return i;
        return -1;
      }

      function show(i) {
        vm.state.current = i;
        vm.view = 'exam';
        save();
        scrollTop();
      }

      vm.hasPrev = function () { return findFrom(vm.state.current - 1, -1) !== -1; };
      vm.isLastInSet = function () { return findFrom(vm.state.current + 1, 1) === -1; };

      vm.next = function () {
        var i = findFrom(vm.state.current + 1, 1);
        if (i === -1) vm.showReview(); else show(i);
      };

      vm.prev = function () {
        var i = findFrom(vm.state.current - 1, -1);
        if (i !== -1) show(i);
      };

      vm.showReview = function () {
        vm.view = 'review';
        scrollTop();
      };

      vm.goTo = function (i) {
        vm.navFilter = 'all';
        show(i);
      };

      vm.reviewSet = function (filter) {
        vm.navFilter = filter;
        var i = findFrom(0, 1);
        if (i === -1) {
          vm.navFilter = 'all';
          $window.alert(filter === 'flagged' ? 'No questions are flagged for review.' : 'All questions are answered.');
          return;
        }
        show(i);
      };

      vm.filterLabel = function () {
        return { all: 'Reviewing all questions', incomplete: 'Reviewing incomplete questions', flagged: 'Reviewing flagged questions' }[vm.navFilter];
      };

      // ---------- finishing ----------
      vm.confirmEnd = function () {
        var unanswered = vm.items.length - vm.answeredCount();
        var msg = (unanswered ? 'You have ' + unanswered + ' incomplete question(s).\n\n' : '') +
          'Are you sure you want to end the exam? You will not be able to change your answers.';
        if ($window.confirm(msg)) vm.finish(false);
      };

      vm.finish = function (timedOut) {
        stopTimer();
        vm.state.finishedAt = Math.min(Date.now(), vm.state.endsAt);
        vm.state.timedOut = !!timedOut;
        save();
        computeResults();
        vm.view = 'results';
        scrollTop();
      };

      function computeResults() {
        var per = {}, correct = 0;
        DOMAINS.forEach(function (d) { per[d.key] = { name: d.name, total: 0, correct: 0 }; });

        vm.items.forEach(function (item, i) {
          var sel = (vm.state.answers[i] || []).slice().sort(numSort);
          var ans = item.q.answer.slice().sort(numSort);
          item.selected = sel;
          item.skipped = sel.length === 0;
          item.correct = sel.length === ans.length && sel.every(function (v, k) { return v === ans[k]; });
          item.flagged = !!vm.state.flags[i];
          var d = per[item.q.domain] || (per[item.q.domain] = { name: item.q.domain, total: 0, correct: 0 });
          d.total++;
          if (item.correct) { d.correct++; correct++; }
        });

        var total = vm.items.length;
        var score = Math.round(100 + 900 * correct / total);
        vm.result = {
          correct: correct,
          wrong: total - correct,
          total: total,
          percent: Math.round(100 * correct / total),
          score: score,
          passed: score >= PASS_SCORE,
          timedOut: vm.state.timedOut,
          seconds: Math.round((vm.state.finishedAt - vm.state.startedAt) / 1000),
          domains: Object.keys(per).map(function (k) { return per[k]; }).filter(function (d) { return d.total; })
            .map(function (d) { d.percent = Math.round(100 * d.correct / d.total); return d; })
        };
        vm.setResultFilter(vm.result.wrong ? 'wrong' : 'all');
      }

      vm.setResultFilter = function (f) {
        vm.resultFilter = f;
        vm.resultList = vm.items.filter(function (item) {
          if (f === 'wrong') return !item.correct;
          if (f === 'correct') return item.correct;
          if (f === 'flagged') return item.flagged;
          return true;
        });
      };

      vm.isCorrectOption = function (item, orig) { return item.q.answer.indexOf(orig) !== -1; };
      vm.wasChosen = function (item, orig) { return item.selected.indexOf(orig) !== -1; };

      vm.home = function () {
        stopTimer();
        vm.canResume = false;
        vm.view = 'start';
        scrollTop();
      };

      vm.discard = function () {
        if (!$window.confirm('Discard the exam in progress?')) return;
        try { $window.localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
        vm.state = null;
        vm.items = [];
        vm.canResume = false;
      };

      function scrollTop() { $window.scrollTo(0, 0); }

      // Keyboard shortcuts during the exam: N = next, P = previous, F = flag.
      $document.on('keydown', function (e) {
        if (vm.view !== 'exam' || e.ctrlKey || e.metaKey || e.altKey) return;
        var tag = (e.target.tagName || '').toLowerCase();
        if (tag === 'input' && e.target.type === 'text') return;
        var key = (e.key || '').toLowerCase();
        var handled = true;
        if (key === 'n' || key === 'arrowright') vm.next();
        else if (key === 'p' || key === 'arrowleft') vm.prev();
        else if (key === 'f') vm.toggleFlag();
        else handled = false;
        if (handled) { e.preventDefault(); $scope.$apply(); }
      });

      // ---------- restore a saved attempt ----------
      var saved = load();
      if (saved && saved.ids && saved.ids.length && saved.ids.every(function (id) { return byId[id]; })) {
        vm.state = saved;
        vm.state.flags = vm.state.flags || {};
        vm.state.answers = vm.state.answers || {};
        vm.items = buildItems(saved);
        // Always open on the start page; a finished attempt is reachable via "View Last Results".
        if (saved.finishedAt) {
          computeResults();
        } else if (Date.now() >= saved.endsAt) {
          vm.state.finishedAt = vm.state.endsAt;
          vm.state.timedOut = true;
          save();
          computeResults();
        } else {
          vm.canResume = true;
          vm.remaining = Math.round((saved.endsAt - Date.now()) / 1000);
        }
      }
    }]);
})();
