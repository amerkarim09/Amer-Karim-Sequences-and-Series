// Amer Karim Sequences and Series - arithmetic and geometric sequences, sums and the infinite sum (no DOM)
(function (root) {
  'use strict';

  function pos(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }
  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function index(v) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('الترتيب مش رقم');
    if (n !== Math.round(n) || n < 1) throw new Error('الترتيب لازم يكون عدد صحيح من 1 وطالع');
    return n;
  }

  // Arithmetic: a_n = a1 + (n-1) d, S_n = n/2 (2a1 + (n-1) d)
  function arithmeticNth(a1, d, n) {
    return real(a1, 'الحد الأول') + (index(n) - 1) * real(d, 'الفرق المشترك');
  }
  function arithmeticSum(a1, d, n) {
    var k = index(n);
    return k / 2 * (2 * real(a1, 'الحد الأول') + (k - 1) * real(d, 'الفرق المشترك'));
  }
  function arithmeticFromTerms(first, second) {
    return { a1: real(first, 'الحد الأول'), d: real(second, 'الحد الثاني') - real(first, 'الحد الأول') };
  }
  // Which position a value sits at, when it sits at a whole position at all
  function arithmeticWhichTerm(a1, d, value) {
    var diff = real(d, 'الفرق المشترك');
    if (diff === 0) throw new Error('الفرق صفر، فكل الحدود زي بعضها');
    var n = (real(value, 'القيمة') - real(a1, 'الحد الأول')) / diff + 1;
    return Math.abs(n - Math.round(n)) < 1e-9 ? Math.round(n) : null;
  }

  // Geometric: a_n = a1 r^(n-1), S_n = a1 (r^n - 1)/(r - 1), S = a1/(1-r) when |r| < 1
  function geometricNth(a1, r, n) {
    return real(a1, 'الحد الأول') * Math.pow(real(r, 'النسبة'), index(n) - 1);
  }
  function geometricSum(a1, r, n) {
    var a = real(a1, 'الحد الأول'), ratio = real(r, 'النسبة'), k = index(n);
    if (ratio === 1) return a * k;
    return a * (Math.pow(ratio, k) - 1) / (ratio - 1);
  }
  function infiniteSum(a1, r) {
    var a = real(a1, 'الحد الأول'), ratio = real(r, 'النسبة');
    if (Math.abs(ratio) >= 1) throw new Error('المجموع اللانهائي بيوجد بس لما |r| أصغر من 1');
    return a / (1 - ratio);
  }
  function geometricWhichTerm(a1, r, value) {
    var a = pos(a1, 'الحد الأول'), ratio = pos(r, 'النسبة'), v = pos(value, 'القيمة');
    if (ratio === 1) throw new Error('النسبة واحد، فكل الحدود زي بعضها');
    var n = Math.log(v / a) / Math.log(ratio) + 1;
    return Math.abs(n - Math.round(n)) < 1e-9 ? Math.round(n) : null;
  }

  function arithmeticMean(a, b) { return (real(a, 'a') + real(b, 'b')) / 2; }
  function geometricMean(a, b) {
    var x = pos(a, 'a'), y = pos(b, 'b');
    return Math.sqrt(x * y);
  }

  // The first terms, so the page can show the sequence itself
  function firstTerms(kind, a1, step, count) {
    var k = String(kind);
    var howMany = Math.min(index(count), 30);
    var out = [];
    for (var i = 1; i <= howMany; i++) {
      out.push(k === 'geometric' ? geometricNth(a1, step, i) : arithmeticNth(a1, step, i));
    }
    return out;
  }

  var api = {
    arithmeticNth: arithmeticNth,
    arithmeticSum: arithmeticSum,
    arithmeticFromTerms: arithmeticFromTerms,
    arithmeticWhichTerm: arithmeticWhichTerm,
    geometricNth: geometricNth,
    geometricSum: geometricSum,
    infiniteSum: infiniteSum,
    geometricWhichTerm: geometricWhichTerm,
    arithmeticMean: arithmeticMean,
    geometricMean: geometricMean,
    firstTerms: firstTerms
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Sequences = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);