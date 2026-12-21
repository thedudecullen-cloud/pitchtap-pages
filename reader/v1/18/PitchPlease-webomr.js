(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-serialization-kotlinx-serialization-core.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-serialization-kotlinx-serialization-core.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'PitchPlease:webomr'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'PitchPlease:webomr'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined') {
      throw new Error("Error loading module 'PitchPlease:webomr'. Its dependency 'kotlinx-serialization-kotlinx-serialization-core' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-core' is loaded prior to 'PitchPlease:webomr'.");
    }
    globalThis['PitchPlease:webomr'] = factory(typeof globalThis['PitchPlease:webomr'] === 'undefined' ? {} : globalThis['PitchPlease:webomr'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-serialization-kotlinx-serialization-core']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var abs = kotlin_kotlin.$_$.i4;
  var roundToInt = kotlin_kotlin.$_$.k4;
  var coerceAtLeast = kotlin_kotlin.$_$.m4;
  var emptyList = kotlin_kotlin.$_$.q1;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.f;
  var until = kotlin_kotlin.$_$.s4;
  var Collection = kotlin_kotlin.$_$.b1;
  var isInterface = kotlin_kotlin.$_$.b4;
  var checkCountOverflow = kotlin_kotlin.$_$.f1;
  var Unit_instance = kotlin_kotlin.$_$.a1;
  var listOf = kotlin_kotlin.$_$.b2;
  var sortWith = kotlin_kotlin.$_$.q2;
  var HashSet_init_$Create$ = kotlin_kotlin.$_$.i;
  var protoOf = kotlin_kotlin.$_$.e4;
  var equals = kotlin_kotlin.$_$.p3;
  var FunctionAdapter = kotlin_kotlin.$_$.h3;
  var Comparator = kotlin_kotlin.$_$.l5;
  var hashCode = kotlin_kotlin.$_$.v3;
  var initMetadataForClass = kotlin_kotlin.$_$.w3;
  var VOID = kotlin_kotlin.$_$.b;
  var to = kotlin_kotlin.$_$.v5;
  var compareValues = kotlin_kotlin.$_$.g3;
  var coerceIn = kotlin_kotlin.$_$.q4;
  var toMutableList = kotlin_kotlin.$_$.c3;
  var initMetadataForObject = kotlin_kotlin.$_$.z3;
  var NoSuchElementException_init_$Create$ = kotlin_kotlin.$_$.r;
  var booleanArray = kotlin_kotlin.$_$.i3;
  var ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.e;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.h1;
  var sortedWith = kotlin_kotlin.$_$.r2;
  var toString = kotlin_kotlin.$_$.u5;
  var joinToString = kotlin_kotlin.$_$.x1;
  var lastOrNull = kotlin_kotlin.$_$.z1;
  var last = kotlin_kotlin.$_$.a2;
  var toString_0 = kotlin_kotlin.$_$.h4;
  var getStringHashCode = kotlin_kotlin.$_$.u3;
  var THROW_CCE = kotlin_kotlin.$_$.p5;
  var eachCount = kotlin_kotlin.$_$.p1;
  var compareTo = kotlin_kotlin.$_$.n3;
  var LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.k;
  var charSequenceLength = kotlin_kotlin.$_$.m3;
  var charSequenceGet = kotlin_kotlin.$_$.l3;
  var _Char___init__impl__6a9atx = kotlin_kotlin.$_$.v;
  var isCharSequence = kotlin_kotlin.$_$.a4;
  var trim = kotlin_kotlin.$_$.j5;
  var charArrayOf = kotlin_kotlin.$_$.k3;
  var trimEnd = kotlin_kotlin.$_$.h5;
  var Regex_init_$Create$ = kotlin_kotlin.$_$.l;
  var trim_0 = kotlin_kotlin.$_$.i5;
  var toSet = kotlin_kotlin.$_$.d3;
  var equals_0 = kotlin_kotlin.$_$.x4;
  var uppercaseChar = kotlin_kotlin.$_$.k5;
  var toString_1 = kotlin_kotlin.$_$.w;
  var RegexOption_IGNORE_CASE_getInstance = kotlin_kotlin.$_$.c;
  var Regex_init_$Create$_0 = kotlin_kotlin.$_$.m;
  var setOf = kotlin_kotlin.$_$.o2;
  var isLetter = kotlin_kotlin.$_$.a5;
  var compareBy = kotlin_kotlin.$_$.f3;
  var maxWithOrNull = kotlin_kotlin.$_$.g2;
  var ensureNotNull = kotlin_kotlin.$_$.q5;
  var contains = kotlin_kotlin.$_$.u4;
  var minWithOrNull = kotlin_kotlin.$_$.j2;
  var isLowerCase = kotlin_kotlin.$_$.b5;
  var startsWith = kotlin_kotlin.$_$.f5;
  var replace = kotlin_kotlin.$_$.c5;
  var distinct = kotlin_kotlin.$_$.n1;
  var addAll = kotlin_kotlin.$_$.c1;
  var substringBeforeLast = kotlin_kotlin.$_$.g5;
  var StringBuilder_init_$Create$ = kotlin_kotlin.$_$.n;
  var split = kotlin_kotlin.$_$.e5;
  var checkIndexOverflow = kotlin_kotlin.$_$.g1;
  var split_0 = kotlin_kotlin.$_$.d5;
  var contains_0 = kotlin_kotlin.$_$.v4;
  var numberToInt = kotlin_kotlin.$_$.d4;
  var toByte = kotlin_kotlin.$_$.f4;
  var Default_getInstance = kotlin_kotlin.$_$.x;
  var FloatCompanionObject_instance = kotlin_kotlin.$_$.y;
  var floatFromBits = kotlin_kotlin.$_$.q3;
  var initMetadataForCompanion = kotlin_kotlin.$_$.x3;
  var max = kotlin_kotlin.$_$.h2;
  var IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.o;
  var copyOfRange = kotlin_kotlin.$_$.k1;
  var plus = kotlin_kotlin.$_$.l2;
  var coerceIn_0 = kotlin_kotlin.$_$.p4;
  var sum = kotlin_kotlin.$_$.u2;
  var coerceAtMost = kotlin_kotlin.$_$.o4;
  var fill = kotlin_kotlin.$_$.s1;
  var first = kotlin_kotlin.$_$.t1;
  var HashMap_init_$Create$ = kotlin_kotlin.$_$.g;
  var sorted = kotlin_kotlin.$_$.s2;
  var getValue = kotlin_kotlin.$_$.u1;
  var mapOf = kotlin_kotlin.$_$.d2;
  var drop = kotlin_kotlin.$_$.o1;
  var take = kotlin_kotlin.$_$.v2;
  var createSimpleEnumSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i;
  var LazyThreadSafetyMode_PUBLICATION_getInstance = kotlin_kotlin.$_$.d;
  var lazy = kotlin_kotlin.$_$.r5;
  var Enum = kotlin_kotlin.$_$.m5;
  var PluginGeneratedSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.h;
  var FloatSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b;
  var typeParametersSerializers = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f;
  var GeneratedSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g;
  var getNumberHashCode = kotlin_kotlin.$_$.s3;
  var StringSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d;
  var IntSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c;
  var ArrayListSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e;
  var BooleanSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a;
  var getBooleanHashCode = kotlin_kotlin.$_$.r3;
  var Long = kotlin_kotlin.$_$.n5;
  var joinToString_0 = kotlin_kotlin.$_$.y1;
  var lazy_0 = kotlin_kotlin.$_$.s5;
  var KProperty1 = kotlin_kotlin.$_$.t4;
  var getPropertyCallableRef = kotlin_kotlin.$_$.t3;
  var toLong = kotlin_kotlin.$_$.g4;
  var toList = kotlin_kotlin.$_$.z2;
  var removeAll = kotlin_kotlin.$_$.n2;
  var numberRangeToNumber = kotlin_kotlin.$_$.c4;
  var singleOrNull = kotlin_kotlin.$_$.p2;
  var toList_0 = kotlin_kotlin.$_$.y2;
  var mutableListOf = kotlin_kotlin.$_$.k2;
  var get_indices = kotlin_kotlin.$_$.v1;
  var plus_0 = kotlin_kotlin.$_$.m2;
  var sort = kotlin_kotlin.$_$.t2;
  var emptyMap = kotlin_kotlin.$_$.r1;
  var minOrNull = kotlin_kotlin.$_$.i2;
  var maxOrNull = kotlin_kotlin.$_$.f2;
  var maxOrNull_0 = kotlin_kotlin.$_$.e2;
  var mapCapacity = kotlin_kotlin.$_$.c2;
  var LinkedHashMap_init_$Create$_0 = kotlin_kotlin.$_$.j;
  var endsWith = kotlin_kotlin.$_$.w4;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.t5;
  var indexOf = kotlin_kotlin.$_$.y4;
  var copyOf = kotlin_kotlin.$_$.l1;
  var average = kotlin_kotlin.$_$.d1;
  var average_0 = kotlin_kotlin.$_$.e1;
  var downTo = kotlin_kotlin.$_$.r4;
  var coerceAtLeast_0 = kotlin_kotlin.$_$.n4;
  var roundToLong = kotlin_kotlin.$_$.l4;
  var abs_0 = kotlin_kotlin.$_$.j4;
  var Monotonic_instance = kotlin_kotlin.$_$.z;
  var ValueTimeMark__elapsedNow_impl_eonqvs = kotlin_kotlin.$_$.u;
  var _Duration___get_inWholeMilliseconds__impl__msfiry = kotlin_kotlin.$_$.t;
  var RuntimeException = kotlin_kotlin.$_$.o5;
  var RuntimeException_init_$Init$ = kotlin_kotlin.$_$.s;
  var captureStack = kotlin_kotlin.$_$.j3;
  var copyToArray = kotlin_kotlin.$_$.m1;
  var defineProp = kotlin_kotlin.$_$.o3;
  //endregion
  //region block: pre-declaration
  initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForObject(AccidentalDetector, 'AccidentalDetector');
  initMetadataForClass(Stroke, 'Stroke');
  initMetadataForClass(Chain, 'Chain');
  initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForObject(AccidentalShape, 'AccidentalShape');
  initMetadataForObject(BarlineDetector, 'BarlineDetector');
  initMetadataForClass(Suggestion, 'Suggestion', Suggestion);
  initMetadataForClass(FromMusic, 'FromMusic');
  initMetadataForClass(sam$kotlin_Comparator$0_2, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(ChartDetails$fromAnalysis$$inlined$groupingBy$1);
  initMetadataForClass(ChartDetails$fromAnalysis$$inlined$groupingBy$2);
  initMetadataForObject(ChartDetails, 'ChartDetails');
  initMetadataForObject(Deskew, 'Deskew');
  initMetadataForClass(Member, 'Member');
  initMetadataForCompanion(Companion);
  initMetadataForClass(GlyphNet, 'GlyphNet');
  initMetadataForObject(GlyphWeights, 'GlyphWeights');
  initMetadataForClass(Spot, 'Spot');
  initMetadataForObject(HeadCandidates, 'HeadCandidates');
  initMetadataForClass(ClefReading, 'ClefReading');
  initMetadataForClass(StaffHeader, 'StaffHeader');
  initMetadataForClass(sam$kotlin_Comparator$0_3, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForObject(HeaderReader, 'HeaderReader');
  initMetadataForObject(HitTester, 'HitTester');
  initMetadataForClass(Band, 'Band');
  initMetadataForClass(InkField, 'InkField');
  initMetadataForClass(Change, 'Change');
  initMetadataForClass(sam$kotlin_Comparator$0_4, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(sam$kotlin_Comparator$0_5, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(KeyChangeDetector$detect$$inlined$groupingBy$1);
  initMetadataForObject(KeyChangeDetector, 'KeyChangeDetector');
  initMetadataForCompanion(Companion_0);
  initMetadataForClass(Glyph, 'Glyph');
  initMetadataForClass(Reading, 'Reading');
  initMetadataForObject(KeySignature, 'KeySignature');
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(Clef, 'Clef', VOID, Enum, VOID, VOID, VOID, {0: Companion_getInstance_1});
  initMetadataForCompanion(Companion_2);
  initMetadataForClass(Accidental, 'Accidental', VOID, Enum, VOID, VOID, VOID, {0: Companion_getInstance_2});
  initMetadataForCompanion(Companion_3);
  initMetadataForClass(NoteheadKind, 'NoteheadKind', VOID, Enum, VOID, VOID, VOID, {0: Companion_getInstance_3});
  initMetadataForCompanion(Companion_4);
  initMetadataForObject($serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(PxRect, 'PxRect', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance});
  initMetadataForCompanion(Companion_5);
  initMetadataForObject($serializer_0, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(DetectedNote, 'DetectedNote', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_0});
  initMetadataForCompanion(Companion_6);
  initMetadataForObject($serializer_1, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(DetectedStaff, 'DetectedStaff', VOID, VOID, VOID, VOID, VOID, {0: $serializer_getInstance_1});
  initMetadataForCompanion(Companion_7);
  initMetadataForClass(PageAnalysis, 'PageAnalysis');
  initMetadataForClass(OmrOptions, 'OmrOptions', OmrOptions);
  initMetadataForObject(NetModels, 'NetModels');
  initMetadataForClass(Hit, 'Hit');
  initMetadataForClass(sam$kotlin_Comparator$0_6, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForObject(NetHeads, 'NetHeads');
  initMetadataForObject(NetAccidentals, 'NetAccidentals');
  initMetadataForClass(NoteheadCandidate, 'NoteheadCandidate');
  initMetadataForClass(Stats, 'Stats', Stats);
  initMetadataForObject(NoteheadDetector, 'NoteheadDetector');
  initMetadataForClass(StaffWork, 'StaffWork');
  initMetadataForCompanion(Companion_8);
  initMetadataForClass(sam$kotlin_Comparator$0_7, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(OmrEngine, 'OmrEngine', OmrEngine);
  initMetadataForClass(Run, 'Run');
  initMetadataForClass(Line, 'Line');
  initMetadataForClass(sam$kotlin_Comparator$0_8, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForObject(PdfText, 'PdfText');
  initMetadataForClass(AccidentalTracker, 'AccidentalTracker');
  initMetadataForObject(PitchMath, 'PitchMath');
  initMetadataForClass(GrayImage, 'GrayImage');
  initMetadataForCompanion(Companion_9);
  initMetadataForClass(BinaryImage, 'BinaryImage');
  initMetadataForClass(IntRect, 'IntRect');
  initMetadataForClass(Component, 'Component');
  initMetadataForCompanion(Companion_10);
  initMetadataForClass(ComponentLabeler, 'ComponentLabeler');
  initMetadataForClass(LineBand, 'LineBand');
  initMetadataForClass(StaffGeometry, 'StaffGeometry');
  initMetadataForObject(StaffDetector, 'StaffDetector');
  initMetadataForObject(Ties, 'Ties');
  initMetadataForClass(Stopwatch, 'Stopwatch', Stopwatch);
  initMetadataForClass(OmrCancelledException, 'OmrCancelledException', OmrCancelledException, RuntimeException);
  initMetadataForObject(PitchPleaseOmr, 'PitchPleaseOmr');
  initMetadataForClass(TextRunJs, 'TextRunJs');
  initMetadataForClass(CategoryJs, 'CategoryJs');
  initMetadataForClass(DetailsJs, 'DetailsJs');
  initMetadataForClass(NoteJs, 'NoteJs');
  initMetadataForClass(StaffJs, 'StaffJs');
  initMetadataForClass(AnalysisJs, 'AnalysisJs');
  //endregion
  function assign($this, notes, kind, refY, r, sp) {
    var c = r;
    var best = null;
    var bestScore = 3.4028235E38;
    var _iterator__ex2g4s = notes.j();
    $l$loop_0: while (_iterator__ex2g4s.k()) {
      var n = _iterator__ex2g4s.l();
      var gap = (n.hi_1.bi_1 - c.di_1 | 0) / sp;
      if (gap < -0.15 || gap > 2.5)
        continue $l$loop_0;
      // Inline function 'kotlin.math.abs' call
      var x = n.gi_1 - refY;
      var dy = Math.abs(x) / sp;
      if (dy > 0.4)
        continue $l$loop_0;
      var score = 4.0 * dy + gap;
      if (score < bestScore) {
        bestScore = score;
        best = n;
      }
    }
    if (!(best == null)) {
      var prev = best.mi_1;
      if (prev == null || abs(best.hi_1.bi_1 - c.di_1 | 0) < abs(best.hi_1.bi_1 - prev.di_1 | 0)) {
        best.li_1 = kind;
        best.mi_1 = c;
      }
    }
  }
  function stackedNaturals($this, img, c, sp) {
    var mask = componentMask(img, c);
    var w = c.wi();
    var h = c.xi();
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = 0.25 * sp;
    var tmp$ret$0 = roundToInt(this_0);
    var edge = coerceAtLeast(tmp$ret$0, 2);
    var inductionVariable = 0;
    if (inductionVariable < edge)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var _destruct__k2r9zo = stackedNaturals$extent(w, mask, y);
        var lo = _destruct__k2r9zo.ic();
        var hi = _destruct__k2r9zo.jc();
        if (hi >= 0 && lo > (w / 2 | 0))
          return emptyList();
        if (hi > w * 0.6)
          return emptyList();
      }
       while (inductionVariable < edge);
    var inductionVariable_0 = h - edge | 0;
    if (inductionVariable_0 < h)
      do {
        var y_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var _destruct__k2r9zo_0 = stackedNaturals$extent(w, mask, y_0);
        var lo_0 = _destruct__k2r9zo_0.ic();
        var hi_0 = _destruct__k2r9zo_0.jc();
        if (hi_0 >= 0 && hi_0 < (w / 2 | 0))
          return emptyList();
        if (hi_0 >= 0 && lo_0 < w * 0.4)
          return emptyList();
      }
       while (inductionVariable_0 < h);
    var bars = ArrayList_init_$Create$();
    var start = -1;
    var inductionVariable_1 = 0;
    if (inductionVariable_1 <= h)
      do {
        var y_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var tmp;
        if (y_1 < h) {
          var tmp1 = until(0, w);
          var tmp$ret$1;
          $l$block: {
            // Inline function 'kotlin.collections.count' call
            var tmp_0;
            if (isInterface(tmp1, Collection)) {
              tmp_0 = tmp1.o();
            } else {
              tmp_0 = false;
            }
            if (tmp_0) {
              tmp$ret$1 = 0;
              break $l$block;
            }
            var count = 0;
            var inductionVariable_2 = tmp1.ae_1;
            var last = tmp1.be_1;
            if (inductionVariable_2 <= last)
              do {
                var element = inductionVariable_2;
                inductionVariable_2 = inductionVariable_2 + 1 | 0;
                var it = element;
                if (!(mask[imul(y_1, w) + it | 0] === 0)) {
                  count = count + 1 | 0;
                  checkCountOverflow(count);
                }
              }
               while (!(element === last));
            tmp$ret$1 = count;
          }
          tmp = tmp$ret$1 >= w * 0.7;
        } else {
          tmp = false;
        }
        var wide = tmp;
        if (wide && start < 0)
          start = y_1;
        if (!wide && start >= 0) {
          bars.e(c.oi_1 + ((start + y_1 | 0) - 1 | 0) / 2.0);
          start = -1;
        }
      }
       while (!(y_1 === h));
    if (!(bars.m() === 4))
      return emptyList();
    var g1 = bars.n(1) - bars.n(0);
    var g2 = bars.n(3) - bars.n(2);
    var tmp_1;
    var containsLower = 0.6 * sp;
    if (!(g1 <= 1.4 * sp ? containsLower <= g1 : false)) {
      tmp_1 = true;
    } else {
      var containsLower_0 = 0.6 * sp;
      tmp_1 = !(g2 <= 1.4 * sp ? containsLower_0 <= g2 : false);
    }
    if (tmp_1)
      return emptyList();
    return listOf([(bars.n(0) + bars.n(1)) / 2.0, (bars.n(2) + bars.n(3)) / 2.0]);
  }
  function stripBrackets($this, noLines, comps, notes, sp) {
    if (comps.m() < 3)
      return Unit_instance;
    // Inline function 'kotlin.collections.sortBy' call
    if (comps.m() > 1) {
      // Inline function 'kotlin.comparisons.compareBy' call
      var tmp = AccidentalDetector$stripBrackets$lambda;
      var tmp$ret$0 = new sam$kotlin_Comparator$0(tmp);
      sortWith(comps, tmp$ret$0);
    }
    var removed = HashSet_init_$Create$();
    var inductionVariable = 0;
    var last = comps.m();
    if (inductionVariable < last)
      $l$loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = comps.n(i);
        if (removed.z(a) || a.wi() > sp * 0.8 || a.xi() < 1.2 * sp || a.xi() > 3.6 * sp)
          continue $l$loop;
        var inductionVariable_0 = i + 1 | 0;
        var last_0 = comps.m();
        if (inductionVariable_0 < last_0)
          $l$loop_8: do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var b = comps.n(j);
            if (removed.z(b))
              continue $l$loop_8;
            if (b.wi() > sp * 0.8)
              continue $l$loop_8;
            var gap = b.ni_1 - a.pi_1 | 0;
            if (gap < 0.5 * sp)
              continue $l$loop_8;
            if (gap > 2.6 * sp)
              break $l$loop_8;
            var tmp3 = a.wi();
            // Inline function 'kotlin.comparisons.minOf' call
            var b_0 = b.wi();
            var tmp_0 = Math.min(tmp3, b_0);
            var tmp5 = a.wi();
            // Inline function 'kotlin.comparisons.maxOf' call
            var b_1 = b.wi();
            if (tmp_0 < Math.max(tmp5, b_1) * 0.7)
              continue $l$loop_8;
            var tmp7 = a.xi();
            // Inline function 'kotlin.comparisons.minOf' call
            var b_2 = b.xi();
            var tmp_1 = Math.min(tmp7, b_2);
            var tmp9 = a.xi();
            // Inline function 'kotlin.comparisons.maxOf' call
            var b_3 = b.xi();
            if (tmp_1 < Math.max(tmp9, b_3) * 0.75)
              continue $l$loop_8;
            // Inline function 'kotlin.math.abs' call
            var x = (a.oi_1 + a.qi_1 | 0) / 2.0 - (b.oi_1 + b.qi_1 | 0) / 2.0;
            if (Math.abs(x) > 0.4 * sp)
              continue $l$loop_8;
            var tmp12 = a.oi_1;
            // Inline function 'kotlin.comparisons.minOf' call
            var b_4 = b.oi_1;
            var top = Math.min(tmp12, b_4);
            var tmp14 = a.qi_1;
            // Inline function 'kotlin.comparisons.maxOf' call
            var b_5 = b.qi_1;
            var bottom = Math.max(tmp14, b_5);
            var tmp$ret$9;
            $l$block_0: {
              // Inline function 'kotlin.collections.any' call
              var tmp_2;
              if (isInterface(notes, Collection)) {
                tmp_2 = notes.o();
              } else {
                tmp_2 = false;
              }
              if (tmp_2) {
                tmp$ret$9 = false;
                break $l$block_0;
              }
              var _iterator__ex2g4s = notes.j();
              while (_iterator__ex2g4s.k()) {
                var element = _iterator__ex2g4s.l();
                if (element.fi_1 > a.ni_1 && element.fi_1 < b.pi_1 && element.gi_1 > top - sp && element.gi_1 < bottom + sp) {
                  tmp$ret$9 = true;
                  break $l$block_0;
                }
              }
              tmp$ret$9 = false;
            }
            if (tmp$ret$9)
              continue $l$loop_8;
            // Inline function 'kotlin.collections.filter' call
            // Inline function 'kotlin.collections.filterTo' call
            var destination = ArrayList_init_$Create$();
            var _iterator__ex2g4s_0 = comps.j();
            while (_iterator__ex2g4s_0.k()) {
              var element_0 = _iterator__ex2g4s_0.l();
              if (!(element_0 === a) && !(element_0 === b) && element_0.ni_1 > a.pi_1 && element_0.pi_1 < b.ni_1) {
                destination.e(element_0);
              }
            }
            var between = destination;
            if (between.m() === 1 && !(AccidentalShape_instance.aj(noLines, between.n(0), sp) == null)) {
              removed.e(a);
              removed.e(b);
              break $l$loop_8;
            }
          }
           while (inductionVariable_0 < last_0);
      }
       while (inductionVariable < last);
    comps.w3(removed);
  }
  function sam$kotlin_Comparator$0(function_0) {
    this.bj_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0).cd = function (a, b) {
    return this.bj_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
    return this.cd(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).h2 = function () {
    return this.bj_1;
  };
  protoOf(sam$kotlin_Comparator$0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.h2(), other.h2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0).hashCode = function () {
    return hashCode(this.h2());
  };
  function stackedNaturals$extent(w, mask, y) {
    var lo = w;
    var hi = -1;
    var inductionVariable = 0;
    if (inductionVariable < w)
      do {
        var x = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(mask[imul(y, w) + x | 0] === 0)) {
          if (x < lo)
            lo = x;
          hi = x;
        }
      }
       while (inductionVariable < w);
    return to(lo, hi);
  }
  function AccidentalDetector$attach$lambda($noLines) {
    return function (it) {
      return !($noLines.ej_1[it] === 0);
    };
  }
  function AccidentalDetector$stripBrackets$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = a.ni_1;
    var tmp$ret$1 = b.ni_1;
    return compareValues(tmp, tmp$ret$1);
  }
  function AccidentalDetector() {
    this.fj_1 = null;
  }
  protoOf(AccidentalDetector).gj = function (noLines, staff, headerEndX, notes, visited, labeler) {
    if (notes.o())
      return Unit_instance;
    var sp = staff.nj();
    var w = noLines.cj_1;
    var h = noLines.dj_1;
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = headerEndX - 2.0 * sp;
    var tmp$ret$0 = roundToInt(this_0);
    var tmp = coerceIn(tmp$ret$0, 0, w - 1 | 0);
    var tmp_0 = coerceIn(staff.lj_1, 0, h - 1 | 0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = staff.jj_1 + sp * 0.5;
    var tmp$ret$1 = roundToInt(this_1);
    var region = new IntRect(tmp, tmp_0, coerceIn(tmp$ret$1, 0, w - 1 | 0), coerceIn(staff.mj_1, 0, h - 1 | 0));
    clearRegion(visited, w, h, region);
    var all = labeler.rj(region, visited, true, VOID, AccidentalDetector$attach$lambda(noLines));
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = all.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      if (element.xi() <= 3.8 * sp && element.wi() <= 1.8 * sp && element.ri_1 >= 0.04 * sp * sp) {
        destination.e(element);
      }
    }
    var comps = toMutableList(destination);
    clearRegion(visited, w, h, region);
    // Inline function 'kotlin.math.roundToInt' call
    var this_2 = sp * 0.4;
    // Inline function 'kotlin.math.max' call
    var b = roundToInt(this_2);
    var pad = Math.max(3, b);
    var merged = true;
    while (merged) {
      merged = false;
      var inductionVariable = 0;
      var last = comps.m();
      if (inductionVariable < last)
        loop: do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var inductionVariable_0 = i + 1 | 0;
          var last_0 = comps.m();
          if (inductionVariable_0 < last_0)
            $l$loop_1: do {
              var j = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var a = comps.n(i);
              var b_0 = comps.n(j);
              if (!a.sj().tj(b_0.sj(), pad))
                continue $l$loop_1;
              var u = a.sj().uj(b_0.sj());
              if (u.xi() > sp * 3.4 || u.wi() > sp * 1.5)
                continue $l$loop_1;
              var bothTall = a.xi() > sp * 2.2 && b_0.xi() > 2.2 * sp;
              if (bothTall && a.wi() > sp * 0.35 && b_0.wi() > 0.35 * sp)
                continue $l$loop_1;
              a.vj(b_0);
              comps.k3(j);
              merged = true;
              break loop;
            }
             while (inductionVariable_0 < last_0);
        }
         while (inductionVariable < last);
    }
    merged = true;
    while (merged) {
      merged = false;
      var inductionVariable_1 = 0;
      var last_1 = comps.m();
      if (inductionVariable_1 < last_1)
        loop_0: do {
          var i_0 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var inductionVariable_2 = i_0 + 1 | 0;
          var last_2 = comps.m();
          if (inductionVariable_2 < last_2)
            $l$loop_3: do {
              var j_0 = inductionVariable_2;
              inductionVariable_2 = inductionVariable_2 + 1 | 0;
              var a_0 = comps.n(i_0);
              var b_1 = comps.n(j_0);
              if (!a_0.sj().tj(b_1.sj(), pad))
                continue $l$loop_3;
              var u_0 = a_0.sj().uj(b_1.sj());
              if (u_0.wi() <= sp * 1.5 || u_0.wi() > 2.1 * sp || u_0.xi() > sp * 3.4)
                continue $l$loop_3;
              var m = a_0.wj();
              m.vj(b_1);
              if (equals(AccidentalShape_instance.aj(noLines, m, sp), Accidental_DOUBLE_FLAT_getInstance())) {
                a_0.vj(b_1);
                comps.k3(j_0);
                merged = true;
                break loop_0;
              }
            }
             while (inductionVariable_2 < last_2);
        }
         while (inductionVariable_1 < last_1);
    }
    stripBrackets(this, noLines, comps, notes, sp);
    var _iterator__ex2g4s_0 = comps.j();
    $l$loop_6: while (_iterator__ex2g4s_0.k()) {
      var c = _iterator__ex2g4s_0.l();
      if (c.ni_1 < headerEndX - sp * 0.5)
        continue $l$loop_6;
      var tmp$ret$7;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_1;
        if (isInterface(notes, Collection)) {
          tmp_1 = notes.o();
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$7 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s_1 = notes.j();
        while (_iterator__ex2g4s_1.k()) {
          var element_0 = _iterator__ex2g4s_1.l();
          if (element_0.fi_1 > (c.ni_1 - 2 | 0) && element_0.fi_1 < (c.pi_1 + 2 | 0) && element_0.gi_1 > (c.oi_1 - 2 | 0) && element_0.gi_1 < (c.qi_1 + 2 | 0)) {
            tmp$ret$7 = true;
            break $l$block_0;
          }
        }
        tmp$ret$7 = false;
      }
      var onHead = tmp$ret$7;
      if (onHead) {
        var tmp0_safe_receiver = this.fj_1;
        if (tmp0_safe_receiver == null)
          null;
        else
          tmp0_safe_receiver(c.sj(), null);
        continue $l$loop_6;
      }
      var kind = AccidentalShape_instance.aj(noLines, c, sp);
      var tmp1_safe_receiver = this.fj_1;
      if (tmp1_safe_receiver == null)
        null;
      else
        tmp1_safe_receiver(c.sj(), kind);
      if (kind == null)
        continue $l$loop_6;
      assign(this, notes, kind, AccidentalShape_instance.xj(kind, c.sj(), sp), c.sj(), sp);
    }
    var _iterator__ex2g4s_2 = all.j();
    $l$loop_8: while (_iterator__ex2g4s_2.k()) {
      var c_0 = _iterator__ex2g4s_2.l();
      if (c_0.ni_1 < headerEndX - sp * 0.5)
        continue $l$loop_8;
      if (c_0.xi() <= 3.8 * sp || c_0.xi() > 7.6 * sp || c_0.wi() > 1.2 * sp || c_0.wi() < 0.35 * sp)
        continue $l$loop_8;
      var _iterator__ex2g4s_3 = stackedNaturals(this, noLines, c_0, sp).j();
      while (_iterator__ex2g4s_3.k()) {
        var refY = _iterator__ex2g4s_3.l();
        var tmp2_safe_receiver = this.fj_1;
        if (tmp2_safe_receiver == null)
          null;
        else
          tmp2_safe_receiver(c_0.sj(), Accidental_NATURAL_getInstance());
        assign(this, notes, Accidental_NATURAL_getInstance(), refY, c_0.sj(), sp);
      }
    }
  };
  var AccidentalDetector_instance;
  function AccidentalDetector_getInstance() {
    return AccidentalDetector_instance;
  }
  function Stroke(x0, x1, top, bottom) {
    this.yj_1 = x0;
    this.zj_1 = x1;
    this.ak_1 = top;
    this.bk_1 = bottom;
  }
  protoOf(Stroke).ck = function () {
    return (this.yj_1 + this.zj_1 | 0) / 2.0;
  };
  protoOf(Stroke).xi = function () {
    return (this.bk_1 - this.ak_1 | 0) + 1 | 0;
  };
  function Chain(x0, x1, top, bottom, centre, refWidth, missed) {
    this.dk_1 = x0;
    this.ek_1 = x1;
    this.fk_1 = top;
    this.gk_1 = bottom;
    this.hk_1 = centre;
    this.ik_1 = refWidth;
    this.jk_1 = missed;
  }
  function dense($this, mask, w, h, fx0, fx1, fy0, fy1, minFraction) {
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = w * fx0;
    var tmp$ret$0 = roundToInt(this_0);
    var x0 = coerceIn(tmp$ret$0, 0, w - 1 | 0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = w * fx1;
    var tmp$ret$1 = roundToInt(this_1);
    var x1 = coerceIn(tmp$ret$1, 1, w);
    // Inline function 'kotlin.math.roundToInt' call
    var this_2 = h * fy0;
    var tmp$ret$2 = roundToInt(this_2);
    var y0 = coerceIn(tmp$ret$2, 0, h - 1 | 0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_3 = h * fy1;
    var tmp$ret$3 = roundToInt(this_3);
    var y1 = coerceIn(tmp$ret$3, 1, h);
    var n = 0;
    var inductionVariable = y0;
    if (inductionVariable < y1)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = x0;
        if (inductionVariable_0 < x1)
          do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (!(mask[imul(y, w) + x | 0] === 0)) {
              n = n + 1 | 0;
            }
          }
           while (inductionVariable_0 < x1);
      }
       while (inductionVariable < y1);
    return n >= (x1 - x0 | 0) * minFraction * (y1 - y0 | 0);
  }
  function dense$default($this, mask, w, h, fx0, fx1, fy0, fy1, minFraction, $super) {
    minFraction = minFraction === VOID ? 0.06 : minFraction;
    return dense($this, mask, w, h, fx0, fx1, fy0, fy1, minFraction);
  }
  function hasBowl($this, mask, w, h) {
    return dense($this, mask, w, h, 0.45, 1.0, 0.35, 1.0, 0.03);
  }
  function isDoubleFlat($this, mask, strokes, w, h) {
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = strokes.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      if (element.ak_1 <= h * 0.12 && element.bk_1 >= h * 0.8 && element.ck() < w * 0.72) {
        destination.e(element);
      }
    }
    var tall = destination;
    if (tall.m() < 2)
      return false;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator = tall.j();
    if (!iterator.k())
      throw NoSuchElementException_init_$Create$();
    var maxValue = iterator.l().ck();
    while (iterator.k()) {
      var v = iterator.l().ck();
      // Inline function 'kotlin.comparisons.maxOf' call
      var a = maxValue;
      maxValue = Math.max(a, v);
    }
    var tmp = maxValue;
    // Inline function 'kotlin.collections.minOf' call
    var iterator_0 = tall.j();
    if (!iterator_0.k())
      throw NoSuchElementException_init_$Create$();
    var minValue = iterator_0.l().ck();
    while (iterator_0.k()) {
      var v_0 = iterator_0.l().ck();
      // Inline function 'kotlin.comparisons.minOf' call
      var a_0 = minValue;
      minValue = Math.min(a_0, v_0);
    }
    if (tmp - minValue < w * 0.2)
      return false;
    return maxRowInk($this, mask, w, h, 0.05, 0.35) <= 0.42;
  }
  function isDoubleSharp($this, mask, w, h) {
    if (w < 6 || h < 6)
      return false;
    var corners = listOf([dense($this, mask, w, h, 0.0, 0.32, 0.0, 0.32, 0.18), dense($this, mask, w, h, 0.68, 1.0, 0.0, 0.32, 0.18), dense($this, mask, w, h, 0.0, 0.32, 0.68, 1.0, 0.18), dense($this, mask, w, h, 0.68, 1.0, 0.68, 1.0, 0.18)]);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(corners, Collection)) {
        tmp = corners.o();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = corners.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        if (!element) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    if (tmp$ret$0)
      return false;
    if (!dense($this, mask, w, h, 0.3, 0.7, 0.3, 0.7, 0.2))
      return false;
    var n = 0;
    var inductionVariable = 0;
    var last = mask.length;
    while (inductionVariable < last) {
      var b = mask[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (!(b === 0)) {
        n = n + 1 | 0;
      }
    }
    var fill = n / imul(w, h);
    return 0.25 <= fill ? fill <= 0.8 : false;
  }
  function maxRowInk($this, mask, w, h, fy0, fy1) {
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = h * fy0;
    var tmp$ret$0 = roundToInt(this_0);
    var y0 = coerceIn(tmp$ret$0, 0, h - 1 | 0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = h * fy1;
    var tmp$ret$1 = roundToInt(this_1);
    var y1 = coerceIn(tmp$ret$1, 1, h);
    var best = 0;
    var inductionVariable = y0;
    if (inductionVariable < y1)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var n = 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < w)
          do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (!(mask[imul(y, w) + x | 0] === 0)) {
              n = n + 1 | 0;
            }
          }
           while (inductionVariable_0 < w);
        if (n > best)
          best = n;
      }
       while (inductionVariable < y1);
    return best / w;
  }
  function verticalStrokes($this, mask, w, h, minFraction) {
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = w * 0.6;
    // Inline function 'kotlin.math.max' call
    var b = roundToInt(this_0);
    var maxRun = Math.max(2, b);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = h * 0.28;
    // Inline function 'kotlin.math.max' call
    var b_0 = roundToInt(this_1);
    var maxMiss = Math.max(3, b_0);
    var done = ArrayList_init_$Create$();
    var active = ArrayList_init_$Create$();
    var inductionVariable = 0;
    if (inductionVariable < h)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var runs = ArrayList_init_$Create$();
        var x = 0;
        while (x < w) {
          var e = x;
          if (!(mask[imul(y, w) + x | 0] === 0)) {
            while ((e + 1 | 0) < w && !(mask[(imul(y, w) + e | 0) + 1 | 0] === 0)) {
              e = e + 1 | 0;
            }
            if (((e - x | 0) + 1 | 0) <= maxRun) {
              // Inline function 'kotlin.intArrayOf' call
              var tmp$ret$4 = new Int32Array([x, e]);
              runs.e(tmp$ret$4);
            }
          }
          x = e + 1 | 0;
        }
        var used = booleanArray(runs.m());
        var _iterator__ex2g4s = active.j();
        while (_iterator__ex2g4s.k()) {
          var ch = _iterator__ex2g4s.l();
          // Inline function 'kotlin.math.roundToInt' call
          var this_2 = ch.ik_1 * 2.5;
          // Inline function 'kotlin.math.max' call
          var b_1 = roundToInt(this_2);
          var tol = Math.max(4, b_1);
          var best = -1;
          var bestD = 3.4028235E38;
          var inductionVariable_0 = 0;
          var last = runs.m() - 1 | 0;
          if (inductionVariable_0 <= last)
            $l$loop_1: do {
              var i = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              if (used[i])
                continue $l$loop_1;
              var r = runs.n(i);
              if (((r[1] - r[0] | 0) + 1 | 0) > tol)
                continue $l$loop_1;
              // Inline function 'kotlin.math.abs' call
              var x_0 = (r[0] + r[1] | 0) / 2.0 - ch.hk_1;
              var d = Math.abs(x_0);
              if (d > ch.ik_1 + 2.0)
                continue $l$loop_1;
              if (d < bestD) {
                best = i;
                bestD = d;
              }
            }
             while (inductionVariable_0 <= last);
          if (best >= 0) {
            used[best] = true;
            var r_0 = runs.n(best);
            var tmp = ch;
            var tmp11 = ch.dk_1;
            // Inline function 'kotlin.comparisons.minOf' call
            var b_2 = r_0[0];
            tmp.dk_1 = Math.min(tmp11, b_2);
            var tmp_0 = ch;
            var tmp13 = ch.ek_1;
            // Inline function 'kotlin.comparisons.maxOf' call
            var b_3 = r_0[1];
            tmp_0.ek_1 = Math.max(tmp13, b_3);
            ch.hk_1 = (r_0[0] + r_0[1] | 0) / 2.0;
            ch.gk_1 = y;
            ch.jk_1 = 0;
          } else {
            ch.jk_1 = ch.jk_1 + 1 | 0;
          }
        }
        var next = ArrayList_init_$Create$_0(active.m() + runs.m() | 0);
        var _iterator__ex2g4s_0 = active.j();
        while (_iterator__ex2g4s_0.k()) {
          var ch_0 = _iterator__ex2g4s_0.l();
          if (ch_0.jk_1 <= maxMiss)
            next.e(ch_0);
          else
            done.e(ch_0);
        }
        var inductionVariable_1 = 0;
        var last_0 = runs.m() - 1 | 0;
        if (inductionVariable_1 <= last_0)
          do {
            var i_0 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            if (!used[i_0]) {
              var r_1 = runs.n(i_0);
              next.e(new Chain(r_1[0], r_1[1], y, y, (r_1[0] + r_1[1] | 0) / 2.0, (r_1[1] - r_1[0] | 0) + 1 | 0, 0));
            }
          }
           while (inductionVariable_1 <= last_0);
        active = next;
      }
       while (inductionVariable < h);
    done.p(active);
    var minLen = h * minFraction;
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s_1 = done.j();
    while (_iterator__ex2g4s_1.k()) {
      var element = _iterator__ex2g4s_1.l();
      if (((element.gk_1 - element.fk_1 | 0) + 1 | 0) >= minLen) {
        destination.e(element);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
    var _iterator__ex2g4s_2 = destination.j();
    while (_iterator__ex2g4s_2.k()) {
      var item = _iterator__ex2g4s_2.l();
      var tmp$ret$13 = new Stroke(item.dk_1, item.ek_1, item.fk_1, item.gk_1);
      destination_0.e(tmp$ret$13);
    }
    // Inline function 'kotlin.collections.sortedBy' call
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp_1 = AccidentalShape$verticalStrokes$lambda;
    var tmp$ret$16 = new sam$kotlin_Comparator$0_1(tmp_1);
    return sortedWith(destination_0, tmp$ret$16);
  }
  function sam$kotlin_Comparator$0_0(function_0) {
    this.kk_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_0).cd = function (a, b) {
    return this.kk_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
    return this.cd(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).h2 = function () {
    return this.kk_1;
  };
  protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.h2(), other.h2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_0).hashCode = function () {
    return hashCode(this.h2());
  };
  function sam$kotlin_Comparator$0_1(function_0) {
    this.lk_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_1).cd = function (a, b) {
    return this.lk_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
    return this.cd(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_1).h2 = function () {
    return this.lk_1;
  };
  protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.h2(), other.h2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_1).hashCode = function () {
    return hashCode(this.h2());
  };
  function AccidentalShape$classify$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = a.ak_1;
    var tmp$ret$1 = b.ak_1;
    return compareValues(tmp, tmp$ret$1);
  }
  function AccidentalShape$classify$lambda_0(it) {
    return '[x' + it.yj_1 + '-' + it.zj_1 + ' y' + it.ak_1 + '-' + it.bk_1 + ']';
  }
  function AccidentalShape$verticalStrokes$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = a.ak_1;
    var tmp$ret$1 = b.ak_1;
    return compareValues(tmp, tmp$ret$1);
  }
  function AccidentalShape() {
    this.yi_1 = null;
    this.zi_1 = 4.0;
  }
  protoOf(AccidentalShape).mk = function (img, c, sp, maxHeightSp) {
    var hSp = c.xi() / sp;
    var wSp = c.wi() / sp;
    if ((0.6 <= hSp ? hSp <= 1.45 : false) && (0.6 <= wSp ? wSp <= 1.45 : false)) {
      var r = isDoubleSharp(this, componentMask(img, c), c.wi(), c.xi()) ? Accidental_DOUBLE_SHARP_getInstance() : null;
      var tmp0_safe_receiver = this.yi_1;
      if (tmp0_safe_receiver == null)
        null;
      else
        tmp0_safe_receiver(c.sj(), 'w=' + c.wi() + ' h=' + c.xi() + ' square -> ' + toString(r));
      return r;
    }
    if (!(1.5 <= hSp ? hSp <= maxHeightSp : false) || !(0.4 <= wSp ? wSp <= 2.1 : false))
      return null;
    var mask = componentMask(img, c);
    var w = c.wi();
    var h = c.xi();
    var strokes = verticalStrokes(this, mask, w, h, 0.45);
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = strokes.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      if (element.xi() >= h * 0.6) {
        destination.e(element);
      }
    }
    var tall = destination;
    // Inline function 'kotlin.collections.sortedBy' call
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp = AccidentalShape$classify$lambda;
    var tmp$ret$3 = new sam$kotlin_Comparator$0_0(tmp);
    var byTop = sortedWith(strokes, tmp$ret$3);
    var tmp$ret$5;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_0;
      if (isInterface(tall, Collection)) {
        tmp_0 = tall.o();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$5 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = tall.j();
      while (_iterator__ex2g4s_0.k()) {
        var element_0 = _iterator__ex2g4s_0.l();
        if (element_0.ck() < w * 0.55) {
          tmp$ret$5 = true;
          break $l$block_0;
        }
      }
      tmp$ret$5 = false;
    }
    var leftTall = tmp$ret$5;
    var tmp$ret$7;
    $l$block_2: {
      // Inline function 'kotlin.collections.any' call
      var tmp_1;
      if (isInterface(tall, Collection)) {
        tmp_1 = tall.o();
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp$ret$7 = false;
        break $l$block_2;
      }
      var _iterator__ex2g4s_1 = tall.j();
      while (_iterator__ex2g4s_1.k()) {
        var element_1 = _iterator__ex2g4s_1.l();
        if (element_1.ck() > w * 0.6) {
          tmp$ret$7 = true;
          break $l$block_2;
        }
      }
      tmp$ret$7 = false;
    }
    var rightTall = tmp$ret$7;
    var tmp_2;
    if (tall.m() >= 2) {
      // Inline function 'kotlin.collections.maxOf' call
      var iterator = tall.j();
      if (!iterator.k())
        throw NoSuchElementException_init_$Create$();
      var maxValue = iterator.l().ck();
      while (iterator.k()) {
        var v = iterator.l().ck();
        // Inline function 'kotlin.comparisons.maxOf' call
        var a = maxValue;
        maxValue = Math.max(a, v);
      }
      var tmp_3 = maxValue;
      // Inline function 'kotlin.collections.minOf' call
      var iterator_0 = tall.j();
      if (!iterator_0.k())
        throw NoSuchElementException_init_$Create$();
      var minValue = iterator_0.l().ck();
      while (iterator_0.k()) {
        var v_0 = iterator_0.l().ck();
        // Inline function 'kotlin.comparisons.minOf' call
        var a_0 = minValue;
        minValue = Math.min(a_0, v_0);
      }
      tmp_2 = tmp_3 - minValue;
    } else {
      tmp_2 = 0.0;
    }
    var spread = tmp_2;
    var topRight = dense$default(this, mask, w, h, 0.55, 1.0, 0.0, 0.15);
    var bottomLeft = dense$default(this, mask, w, h, 0.0, 0.45, 0.85, 1.0);
    var result = !rightTall && hasBowl(this, mask, w, h) && isDoubleFlat(this, mask, strokes, w, h) ? Accidental_DOUBLE_FLAT_getInstance() : leftTall && !rightTall && hasBowl(this, mask, w, h) && !topRight ? Accidental_FLAT_getInstance() : byTop.m() < 2 ? null : byTop.n(0).bk_1 < h * 0.92 && byTop.n(1).ak_1 > h * 0.08 && !topRight && !bottomLeft ? Accidental_NATURAL_getInstance() : tall.m() >= 2 && spread >= w * 0.25 ? Accidental_SHARP_getInstance() : topRight && bottomLeft && strokes.m() >= 2 ? Accidental_SHARP_getInstance() : null;
    var tmp1_safe_receiver = this.yi_1;
    if (tmp1_safe_receiver == null)
      null;
    else {
      var tmp_4 = c.sj();
      var tmp_5 = fixed2(hSp);
      tmp1_safe_receiver(tmp_4, 'w=' + w + ' h=' + h + ' hSp=' + tmp_5 + ' strokes=' + joinToString(strokes, '', VOID, VOID, VOID, VOID, AccidentalShape$classify$lambda_0) + ' ' + ('tall=' + tall.m() + ' bowl=' + hasBowl(this, mask, w, h) + ' tr=' + topRight + ' bl=' + bottomLeft + ' -> ' + toString(result)));
    }
    return result;
  };
  protoOf(AccidentalShape).aj = function (img, c, sp, maxHeightSp, $super) {
    maxHeightSp = maxHeightSp === VOID ? this.zi_1 : maxHeightSp;
    return $super === VOID ? this.mk(img, c, sp, maxHeightSp) : $super.mk.call(this, img, c, sp, maxHeightSp);
  };
  protoOf(AccidentalShape).xj = function (kind, r, sp) {
    switch (kind.m1_1) {
      case 2:
      case 5:
        return r.ei_1 - 0.5 * sp;
      default:
        return (r.ci_1 + r.ei_1 | 0) / 2.0;
    }
  };
  protoOf(AccidentalShape).nk = function (img, c, kind) {
    if (!kind.equals(Accidental_FLAT_getInstance()) && !kind.equals(Accidental_DOUBLE_FLAT_getInstance()))
      return (c.oi_1 + c.qi_1 | 0) / 2.0;
    var mask = componentMask(img, c);
    var w = c.wi();
    var h = c.xi();
    var tmp;
    if (kind.equals(Accidental_FLAT_getInstance())) {
      // Inline function 'kotlin.math.roundToInt' call
      var this_0 = w * 0.45;
      var tmp$ret$0 = roundToInt(this_0);
      tmp = coerceAtLeast(tmp$ret$0, 1);
    } else {
      // Inline function 'kotlin.math.roundToInt' call
      var this_1 = w * 0.725;
      var tmp_0 = roundToInt(this_1);
      // Inline function 'kotlin.math.max' call
      var b = w - 1 | 0;
      var tmp$ret$2 = Math.max(1, b);
      tmp = coerceIn(tmp_0, 1, tmp$ret$2);
    }
    var xs = tmp;
    var first = -1;
    var last = -1;
    var inductionVariable = 0;
    if (inductionVariable < h)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var hit = false;
        var inductionVariable_0 = xs;
        if (inductionVariable_0 < w)
          $l$loop: do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (!(mask[imul(y, w) + x | 0] === 0)) {
              hit = true;
              break $l$loop;
            }
          }
           while (inductionVariable_0 < w);
        if (hit) {
          if (first < 0)
            first = y;
          last = y;
        }
      }
       while (inductionVariable < h);
    return first < 0 ? (c.oi_1 + c.qi_1 | 0) / 2.0 : c.oi_1 + (first + last | 0) / 2.0;
  };
  protoOf(AccidentalShape).ok = function (img, c, staff, kind) {
    return staff.pk(this.nk(img, c, kind));
  };
  var AccidentalShape_instance;
  function AccidentalShape_getInstance() {
    return AccidentalShape_instance;
  }
  function BarlineDetector() {
  }
  protoOf(BarlineDetector).qk = function (bin, staff, headerEndX, notes) {
    var sp = staff.nj();
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = staff.rk() + 1.0;
    var y0 = roundToInt(this_0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = staff.sk() - 1.0;
    var y1 = roundToInt(this_1);
    var columns = ArrayList_init_$Create$();
    var x0 = coerceIn(headerEndX, 0, bin.cj_1 - 1 | 0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_2 = staff.jj_1 + 0.3 * sp;
    var tmp$ret$2 = roundToInt(this_2);
    var x1 = coerceIn(tmp$ret$2, 0, bin.cj_1 - 1 | 0);
    var inductionVariable = x0;
    if (inductionVariable <= x1)
      do {
        var x = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var gaps = 0;
        var run = 0;
        var longest = 0;
        var solid = true;
        var inductionVariable_0 = y0;
        if (inductionVariable_0 <= y1)
          $l$loop: do {
            var y = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var tmp4 = x;
            // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
            var y_0 = y;
            if (!(bin.ej_1[imul(y_0, bin.cj_1) + tmp4 | 0] === 0))
              run = 0;
            else {
              run = run + 1 | 0;
              gaps = gaps + 1 | 0;
              if (run > longest)
                longest = run;
            }
            if (longest > 2) {
              solid = false;
              break $l$loop;
            }
          }
           while (!(y === y1));
        if (solid && gaps <= (y1 - y0 | 0) * 0.1) {
          columns.e(x);
        }
      }
       while (!(x === x1));
    var groups = ArrayList_init_$Create$();
    var _iterator__ex2g4s = columns.j();
    while (_iterator__ex2g4s.k()) {
      var x_0 = _iterator__ex2g4s.l();
      var last_0 = lastOrNull(groups);
      if (last_0 == null || (x_0 - last_0.hc_1 | 0) > 2)
        groups.e(to(x_0, x_0));
      else {
        groups.c3(groups.m() - 1 | 0, to(last_0.gc_1, x_0));
      }
    }
    var out = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = groups.j();
    $l$loop_1: while (_iterator__ex2g4s_0.k()) {
      var _destruct__k2r9zo = _iterator__ex2g4s_0.l();
      var a = _destruct__k2r9zo.ic();
      var b = _destruct__k2r9zo.jc();
      if (((b - a | 0) + 1 | 0) > 0.7 * sp)
        continue $l$loop_1;
      var cx = (a + b | 0) / 2.0;
      var tmp$ret$4;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp;
        if (isInterface(notes, Collection)) {
          tmp = notes.o();
        } else {
          tmp = false;
        }
        if (tmp) {
          tmp$ret$4 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s_1 = notes.j();
        while (_iterator__ex2g4s_1.k()) {
          var element = _iterator__ex2g4s_1.l();
          // Inline function 'kotlin.math.abs' call
          var x_1 = element.fi_1 - cx;
          if (Math.abs(x_1) < 0.95 * sp) {
            tmp$ret$4 = true;
            break $l$block_0;
          }
        }
        tmp$ret$4 = false;
      }
      if (tmp$ret$4)
        continue $l$loop_1;
      if (out.o() || cx - last(out) >= sp * 1.0) {
        out.e(cx);
      }
    }
    return out;
  };
  var BarlineDetector_instance;
  function BarlineDetector_getInstance() {
    return BarlineDetector_instance;
  }
  function Suggestion(title, subtitle, arranger, voicing, key, startingPitch, categories) {
    title = title === VOID ? null : title;
    subtitle = subtitle === VOID ? null : subtitle;
    arranger = arranger === VOID ? null : arranger;
    voicing = voicing === VOID ? null : voicing;
    key = key === VOID ? null : key;
    startingPitch = startingPitch === VOID ? null : startingPitch;
    categories = categories === VOID ? emptyList() : categories;
    this.tk_1 = title;
    this.uk_1 = subtitle;
    this.vk_1 = arranger;
    this.wk_1 = voicing;
    this.xk_1 = key;
    this.yk_1 = startingPitch;
    this.zk_1 = categories;
  }
  protoOf(Suggestion).toString = function () {
    return 'Suggestion(title=' + this.tk_1 + ', subtitle=' + this.uk_1 + ', arranger=' + this.vk_1 + ', voicing=' + this.wk_1 + ', key=' + this.xk_1 + ', startingPitch=' + this.yk_1 + ', categories=' + toString_0(this.zk_1) + ')';
  };
  protoOf(Suggestion).hashCode = function () {
    var result = this.tk_1 == null ? 0 : getStringHashCode(this.tk_1);
    result = imul(result, 31) + (this.uk_1 == null ? 0 : getStringHashCode(this.uk_1)) | 0;
    result = imul(result, 31) + (this.vk_1 == null ? 0 : getStringHashCode(this.vk_1)) | 0;
    result = imul(result, 31) + (this.wk_1 == null ? 0 : getStringHashCode(this.wk_1)) | 0;
    result = imul(result, 31) + (this.xk_1 == null ? 0 : getStringHashCode(this.xk_1)) | 0;
    result = imul(result, 31) + (this.yk_1 == null ? 0 : getStringHashCode(this.yk_1)) | 0;
    result = imul(result, 31) + hashCode(this.zk_1) | 0;
    return result;
  };
  protoOf(Suggestion).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Suggestion))
      return false;
    var tmp0_other_with_cast = other instanceof Suggestion ? other : THROW_CCE();
    if (!(this.tk_1 == tmp0_other_with_cast.tk_1))
      return false;
    if (!(this.uk_1 == tmp0_other_with_cast.uk_1))
      return false;
    if (!(this.vk_1 == tmp0_other_with_cast.vk_1))
      return false;
    if (!(this.wk_1 == tmp0_other_with_cast.wk_1))
      return false;
    if (!(this.xk_1 == tmp0_other_with_cast.xk_1))
      return false;
    if (!(this.yk_1 == tmp0_other_with_cast.yk_1))
      return false;
    if (!equals(this.zk_1, tmp0_other_with_cast.zk_1))
      return false;
    return true;
  };
  function FromMusic(voicing, key, startingPitch) {
    this.al_1 = voicing;
    this.bl_1 = key;
    this.cl_1 = startingPitch;
  }
  protoOf(FromMusic).toString = function () {
    return 'FromMusic(voicing=' + this.al_1 + ', key=' + this.bl_1 + ', startingPitch=' + this.cl_1 + ')';
  };
  protoOf(FromMusic).hashCode = function () {
    var result = this.al_1 == null ? 0 : getStringHashCode(this.al_1);
    result = imul(result, 31) + (this.bl_1 == null ? 0 : getStringHashCode(this.bl_1)) | 0;
    result = imul(result, 31) + (this.cl_1 == null ? 0 : getStringHashCode(this.cl_1)) | 0;
    return result;
  };
  protoOf(FromMusic).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof FromMusic))
      return false;
    var tmp0_other_with_cast = other instanceof FromMusic ? other : THROW_CCE();
    if (!(this.al_1 == tmp0_other_with_cast.al_1))
      return false;
    if (!(this.bl_1 == tmp0_other_with_cast.bl_1))
      return false;
    if (!(this.cl_1 == tmp0_other_with_cast.cl_1))
      return false;
    return true;
  };
  function fromAnalysis($this, a) {
    if (a == null || a.hl_1.o())
      return new FromMusic(null, null, null);
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = a.hl_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      if (element.dm_1) {
        destination.e(element);
      }
    }
    var verified = destination;
    // Inline function 'kotlin.collections.groupingBy' call
    var tmp$ret$3 = new ChartDetails$fromAnalysis$$inlined$groupingBy$1(verified);
    var tmp4 = eachCount(tmp$ret$3).k1();
    var tmp$ret$4;
    $l$block_0: {
      // Inline function 'kotlin.collections.maxByOrNull' call
      var iterator = tmp4.j();
      if (!iterator.k()) {
        tmp$ret$4 = null;
        break $l$block_0;
      }
      var maxElem = iterator.l();
      if (!iterator.k()) {
        tmp$ret$4 = maxElem;
        break $l$block_0;
      }
      var maxValue = maxElem.e1();
      do {
        var e = iterator.l();
        var v = e.e1();
        if (compareTo(maxValue, v) < 0) {
          maxElem = e;
          maxValue = v;
        }
      }
       while (iterator.k());
      tmp$ret$4 = maxElem;
    }
    var tmp0_safe_receiver = tmp$ret$4;
    var fifths = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.d1();
    var tmp;
    if (fifths == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = ChartDetails_getInstance().sm(fifths);
    }
    var key = tmp;
    var tmp_0;
    if (fifths == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_0 = ChartDetails_getInstance().tm(fifths) + '4';
    }
    var pitch = tmp_0;
    // Inline function 'kotlin.collections.groupBy' call
    var tmp0_0 = a.hl_1;
    // Inline function 'kotlin.collections.groupByTo' call
    var destination_0 = LinkedHashMap_init_$Create$();
    var _iterator__ex2g4s_0 = tmp0_0.j();
    while (_iterator__ex2g4s_0.k()) {
      var element_0 = _iterator__ex2g4s_0.l();
      var key_0 = element_0.ol_1;
      // Inline function 'kotlin.collections.getOrPut' call
      var value = destination_0.h1(key_0);
      var tmp_1;
      if (value == null) {
        var answer = ArrayList_init_$Create$();
        destination_0.b3(key_0, answer);
        tmp_1 = answer;
      } else {
        tmp_1 = value;
      }
      var list = tmp_1;
      list.e(element_0);
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = destination_0.j1();
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_1 = this_0.j();
    while (_iterator__ex2g4s_1.k()) {
      var item = _iterator__ex2g4s_1.l();
      var tmp$ret$16 = item.m();
      destination_1.e(tmp$ret$16);
    }
    var perSystem = destination_1;
    // Inline function 'kotlin.collections.groupingBy' call
    var tmp$ret$19 = new ChartDetails$fromAnalysis$$inlined$groupingBy$2(perSystem);
    var tmp17 = eachCount(tmp$ret$19).k1();
    var tmp$ret$20;
    $l$block_2: {
      // Inline function 'kotlin.collections.maxByOrNull' call
      var iterator_0 = tmp17.j();
      if (!iterator_0.k()) {
        tmp$ret$20 = null;
        break $l$block_2;
      }
      var maxElem_0 = iterator_0.l();
      if (!iterator_0.k()) {
        tmp$ret$20 = maxElem_0;
        break $l$block_2;
      }
      var maxValue_0 = maxElem_0.e1();
      do {
        var e_0 = iterator_0.l();
        var v_0 = e_0.e1();
        if (compareTo(maxValue_0, v_0) < 0) {
          maxElem_0 = e_0;
          maxValue_0 = v_0;
        }
      }
       while (iterator_0.k());
      tmp$ret$20 = maxElem_0;
    }
    var tmp3_safe_receiver = tmp$ret$20;
    var common = tmp3_safe_receiver == null ? null : tmp3_safe_receiver.d1();
    // Inline function 'kotlin.collections.filter' call
    var tmp0_1 = a.hl_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination_2 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_2 = tmp0_1.j();
    while (_iterator__ex2g4s_2.k()) {
      var element_1 = _iterator__ex2g4s_2.l();
      if (element_1.rl_1) {
        destination_2.e(element_1);
      }
    }
    var clefs = destination_2;
    var tmp_2;
    var tmp_3;
    var tmp_4;
    if (common === 2) {
      var tmp$ret$26;
      $l$block_4: {
        // Inline function 'kotlin.collections.any' call
        var tmp_5;
        if (isInterface(clefs, Collection)) {
          tmp_5 = clefs.o();
        } else {
          tmp_5 = false;
        }
        if (tmp_5) {
          tmp$ret$26 = false;
          break $l$block_4;
        }
        var _iterator__ex2g4s_3 = clefs.j();
        while (_iterator__ex2g4s_3.k()) {
          var element_2 = _iterator__ex2g4s_3.l();
          if (element_2.ql_1.equals(Clef_TREBLE_getInstance())) {
            tmp$ret$26 = true;
            break $l$block_4;
          }
        }
        tmp$ret$26 = false;
      }
      tmp_4 = tmp$ret$26;
    } else {
      tmp_4 = false;
    }
    if (tmp_4) {
      var tmp$ret$28;
      $l$block_6: {
        // Inline function 'kotlin.collections.any' call
        var tmp_6;
        if (isInterface(clefs, Collection)) {
          tmp_6 = clefs.o();
        } else {
          tmp_6 = false;
        }
        if (tmp_6) {
          tmp$ret$28 = false;
          break $l$block_6;
        }
        var _iterator__ex2g4s_4 = clefs.j();
        while (_iterator__ex2g4s_4.k()) {
          var element_3 = _iterator__ex2g4s_4.l();
          if (element_3.ql_1.equals(Clef_BASS_getInstance())) {
            tmp$ret$28 = true;
            break $l$block_6;
          }
        }
        tmp$ret$28 = false;
      }
      tmp_3 = tmp$ret$28;
    } else {
      tmp_3 = false;
    }
    if (tmp_3) {
      tmp_2 = 'TTBB (barbershop)';
    } else {
      if (common === 4) {
        tmp_2 = 'SATB';
      } else {
        tmp_2 = null;
      }
    }
    var voicing = tmp_2;
    return new FromMusic(voicing, key, pitch);
  }
  function headerLines($this, lines) {
    if (lines.o())
      return emptyList();
    // Inline function 'kotlin.collections.maxOf' call
    var iterator = lines.j();
    if (!iterator.k())
      throw NoSuchElementException_init_$Create$();
    var maxValue = iterator.l().wm_1;
    while (iterator.k()) {
      var v = iterator.l().wm_1;
      // Inline function 'kotlin.comparisons.maxOf' call
      var a = maxValue;
      maxValue = Math.max(a, v);
    }
    var deepest = maxValue;
    // Inline function 'kotlin.math.max' call
    var b = 0.22 * deepest;
    var cut = Math.max(120.0, b);
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = lines.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      if (element.wm_1 <= cut) {
        destination.e(element);
      }
    }
    return destination;
  }
  function garbled($this, s) {
    // Inline function 'kotlin.text.count' call
    var count = 0;
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(s)) {
      var element = charSequenceGet(s, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      if (element === _Char___init__impl__6a9atx(63) || element === _Char___init__impl__6a9atx(65533)) {
        count = count + 1 | 0;
      }
    }
    return count >= 2;
  }
  function looksLikeCredit($this, text) {
    return $this.hm_1.o9(text) || $this.im_1.o9(text) || $this.lm_1.o9(text) || isVoicePart($this, text);
  }
  function isVoicePart($this, text) {
    // Inline function 'kotlin.text.trim' call
    var tmp$ret$0 = toString_0(trim(isCharSequence(text) ? text : THROW_CCE()));
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var t = trimEnd(tmp$ret$0, charArrayOf([_Char___init__impl__6a9atx(46), _Char___init__impl__6a9atx(58)])).toUpperCase();
    return $this.fm_1.z(t) || $this.gm_1.z(t) || Regex_init_$Create$('(SOPRANO|ALTO|TENOR|BASS)\\s*[12]').n9(t);
  }
  function arrangerOf($this, header) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = header.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        if (ChartDetails_getInstance().hm_1.o9(element.um_1)) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var start = tmp;
    var parts = ArrayList_init_$Create$();
    // Inline function 'kotlin.text.trim' call
    var this_0 = $this.hm_1.s9(start.um_1, '');
    // Inline function 'kotlin.takeIf' call
    var this_1 = toString_0(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
    var tmp_0;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(this_1) > 0) {
      tmp_0 = this_1;
    } else {
      tmp_0 = null;
    }
    var tmp1_safe_receiver = tmp_0;
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      parts.e(tmp1_safe_receiver);
    }
    var lastY = start.wm_1;
    // Inline function 'kotlin.collections.sortedBy' call
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp_1 = ChartDetails$arrangerOf$lambda;
    var tmp$ret$8 = new sam$kotlin_Comparator$0_2(tmp_1);
    var _iterator__ex2g4s_0 = sortedWith(header, tmp$ret$8).j();
    $l$loop_0: while (_iterator__ex2g4s_0.k()) {
      var line = _iterator__ex2g4s_0.l();
      if (line.wm_1 <= start.wm_1 + 0.5)
        continue $l$loop_0;
      var tmp_2 = line.wm_1 - lastY;
      var tmp10 = line.xm_1;
      // Inline function 'kotlin.math.max' call
      var b = start.xm_1;
      if (tmp_2 > Math.max(tmp10, b) * 2.2)
        break $l$loop_0;
      var tmp_3;
      var tmp_4;
      // Inline function 'kotlin.math.abs' call
      var x = line.vm_1 - start.vm_1;
      if (Math.abs(x) <= start.xm_1 * 4.0) {
        tmp_4 = !looksLikeCredit($this, line.um_1);
      } else {
        tmp_4 = false;
      }
      if (tmp_4) {
        tmp_3 = !$this.om_1.n9(line.um_1);
      } else {
        tmp_3 = false;
      }
      if (tmp_3) {
        // Inline function 'kotlin.text.trim' call
        var this_2 = line.um_1;
        var tmp$ret$12 = toString_0(trim(isCharSequence(this_2) ? this_2 : THROW_CCE()));
        parts.e(tmp$ret$12);
        lastY = line.wm_1;
      }
    }
    // Inline function 'kotlin.text.trim' call
    var this_3 = Regex_init_$Create$(',\\s*&').s9(Regex_init_$Create$('\\s+').s9(joinToString(parts, ' '), ' '), ' &');
    var tmp$ret$13 = toString_0(trim(isCharSequence(this_3) ? this_3 : THROW_CCE()));
    var joined = trim_0(tmp$ret$13, charArrayOf([_Char___init__impl__6a9atx(44), _Char___init__impl__6a9atx(59), _Char___init__impl__6a9atx(46)]));
    // Inline function 'kotlin.takeIf' call
    var this_4 = $this.ym(joined);
    var tmp_5;
    var tmp_6;
    var containsArg = this_4.length;
    if (2 <= containsArg ? containsArg <= 90 : false) {
      tmp_6 = !garbled(ChartDetails_getInstance(), this_4);
    } else {
      tmp_6 = false;
    }
    if (tmp_6) {
      tmp_5 = this_4;
    } else {
      tmp_5 = null;
    }
    var tmp2_safe_receiver = tmp_5;
    var tmp_7;
    if (tmp2_safe_receiver == null) {
      tmp_7 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_7 = ChartDetails_getInstance().zm(tmp2_safe_receiver);
    }
    return tmp_7;
  }
  function voicingFromText($this, lines) {
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(lines, 10));
    var _iterator__ex2g4s = lines.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      // Inline function 'kotlin.text.trim' call
      var this_0 = item.um_1;
      var tmp$ret$0 = toString_0(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
      // Inline function 'kotlin.text.uppercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$3 = trimEnd(tmp$ret$0, charArrayOf([_Char___init__impl__6a9atx(46), _Char___init__impl__6a9atx(58)])).toUpperCase();
      destination.e(tmp$ret$3);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = destination.j();
    while (_iterator__ex2g4s_0.k()) {
      var element = _iterator__ex2g4s_0.l();
      if (element.length <= 12) {
        destination_0.e(element);
      }
    }
    var labels = toSet(destination_0);
    var tmp;
    if (labels.z('LEAD')) {
      var tmp4 = $this.fm_1;
      var tmp$ret$9;
      $l$block: {
        // Inline function 'kotlin.collections.count' call
        var tmp_0;
        if (isInterface(tmp4, Collection)) {
          tmp_0 = tmp4.o();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$9 = 0;
          break $l$block;
        }
        var count = 0;
        var _iterator__ex2g4s_1 = tmp4.j();
        while (_iterator__ex2g4s_1.k()) {
          var element_0 = _iterator__ex2g4s_1.l();
          if (labels.z(element_0)) {
            count = count + 1 | 0;
            checkCountOverflow(count);
          }
        }
        tmp$ret$9 = count;
      }
      tmp = tmp$ret$9 >= 3;
    } else {
      tmp = false;
    }
    if (tmp)
      return 'TTBB (barbershop)';
    var tmp6 = $this.gm_1;
    var tmp$ret$11;
    $l$block_0: {
      // Inline function 'kotlin.collections.count' call
      var tmp_1;
      if (isInterface(tmp6, Collection)) {
        tmp_1 = tmp6.o();
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp$ret$11 = 0;
        break $l$block_0;
      }
      var count_0 = 0;
      var _iterator__ex2g4s_2 = tmp6.j();
      while (_iterator__ex2g4s_2.k()) {
        var element_1 = _iterator__ex2g4s_2.l();
        if (labels.z(element_1)) {
          count_0 = count_0 + 1 | 0;
          checkCountOverflow(count_0);
        }
      }
      tmp$ret$11 = count_0;
    }
    if (tmp$ret$11 >= 3) {
      var s = labels.z('SOPRANO');
      var a = labels.z('ALTO');
      var t = labels.z('TENOR');
      var b = labels.z('BASS');
      if (s && a && t && b)
        return 'SATB';
      if (s && a && !b)
        return 'SSAA';
    }
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var text = joinToString(lines, ' ', VOID, VOID, VOID, VOID, ChartDetails$voicingFromText$lambda).toUpperCase();
    var _iterator__ex2g4s_3 = listOf(['TTBB', 'SATB', 'SSAA', 'SSA', 'TTB']).j();
    while (_iterator__ex2g4s_3.k()) {
      var v = _iterator__ex2g4s_3.l();
      if (Regex_init_$Create$('\\b' + v + '\\b').o9(text))
        return v;
    }
    return null;
  }
  function sam$kotlin_Comparator$0_2(function_0) {
    this.an_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_2).cd = function (a, b) {
    return this.an_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_2).compare = function (a, b) {
    return this.cd(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_2).h2 = function () {
    return this.an_1;
  };
  protoOf(sam$kotlin_Comparator$0_2).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.h2(), other.h2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_2).hashCode = function () {
    return hashCode(this.h2());
  };
  function read$_anonymous_$under_yk8j2r($line, it) {
    var tmp;
    if (it.wm_1 > $line.wm_1 && it.wm_1 - $line.wm_1 <= $line.xm_1 * 1.8) {
      // Inline function 'kotlin.math.abs' call
      var x = it.vm_1 - $line.vm_1;
      tmp = Math.abs(x) <= $line.xm_1 * 2.0;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function combine$first($pages, f) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstNotNullOfOrNull' call
      var _iterator__ex2g4s = $pages.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        var result = f(element);
        if (!(result == null)) {
          tmp$ret$0 = result;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    return tmp$ret$0;
  }
  function ChartDetails$read$lambda(it) {
    return it.xm_1;
  }
  function ChartDetails$read$lambda_0(it) {
    return -it.wm_1;
  }
  function ChartDetails$read$lambda_1(it) {
    return it.wm_1;
  }
  function ChartDetails$read$lambda_2(it) {
    return -it.xm_1;
  }
  function ChartDetails$read$lambda_3(it) {
    return it.um_1;
  }
  function ChartDetails$combine$lambda(it) {
    return it.tk_1;
  }
  function ChartDetails$combine$lambda_0($title) {
    return function (s) {
      var tmp0_safe_receiver = s.uk_1;
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.takeIf' call
        var tmp_0;
        if (!equals_0(tmp0_safe_receiver, $title, true)) {
          tmp_0 = tmp0_safe_receiver;
        } else {
          tmp_0 = null;
        }
        tmp = tmp_0;
      }
      return tmp;
    };
  }
  function ChartDetails$combine$lambda_1(it) {
    return it.vk_1;
  }
  function ChartDetails$combine$lambda_2(it) {
    return it.wk_1;
  }
  function ChartDetails$combine$lambda_3(it) {
    return it.xk_1;
  }
  function ChartDetails$combine$lambda_4(it) {
    return it.yk_1;
  }
  function ChartDetails$tidyTitle$lambda(p) {
    // Inline function 'kotlin.text.replaceFirstChar' call
    var tmp;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(p) > 0) {
      var it = charSequenceGet(p, 0);
      var tmp3 = uppercaseChar(it);
      // Inline function 'kotlin.text.substring' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.text.plus' call
      var other = p.substring(1);
      tmp = toString_1(tmp3) + other;
    } else {
      tmp = p;
    }
    return tmp;
  }
  function ChartDetails$tidyTitle$lambda_0(part) {
    var tmp;
    if (Regex_init_$Create$("^[a-z]'[a-z]{3}").o9(part)) {
      // Inline function 'kotlin.text.substring' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_0 = part.substring(0, 2) + toString_1(uppercaseChar(charSequenceGet(part, 2)));
      // Inline function 'kotlin.text.substring' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = tmp_0 + part.substring(3);
    } else {
      tmp = part;
    }
    var q = tmp;
    // Inline function 'kotlin.text.replaceFirstChar' call
    var tmp_1;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(q) > 0) {
      var it = charSequenceGet(q, 0);
      var tmp3 = uppercaseChar(it);
      // Inline function 'kotlin.text.substring' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.text.plus' call
      var other = q.substring(1);
      tmp_1 = toString_1(tmp3) + other;
    } else {
      tmp_1 = q;
    }
    return tmp_1;
  }
  function ChartDetails$fromAnalysis$$inlined$groupingBy$1($this) {
    this.bn_1 = $this;
  }
  protoOf(ChartDetails$fromAnalysis$$inlined$groupingBy$1).z2 = function () {
    return this.bn_1.j();
  };
  protoOf(ChartDetails$fromAnalysis$$inlined$groupingBy$1).cn = function (element) {
    return element.tl_1;
  };
  protoOf(ChartDetails$fromAnalysis$$inlined$groupingBy$1).a3 = function (element) {
    return this.cn((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  function ChartDetails$fromAnalysis$$inlined$groupingBy$2($this) {
    this.dn_1 = $this;
  }
  protoOf(ChartDetails$fromAnalysis$$inlined$groupingBy$2).z2 = function () {
    return this.dn_1.j();
  };
  protoOf(ChartDetails$fromAnalysis$$inlined$groupingBy$2).cn = function (element) {
    return element;
  };
  protoOf(ChartDetails$fromAnalysis$$inlined$groupingBy$2).a3 = function (element) {
    return this.cn((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  function ChartDetails$arrangerOf$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = a.wm_1;
    var tmp$ret$1 = b.wm_1;
    return compareValues(tmp, tmp$ret$1);
  }
  function ChartDetails$voicingFromText$lambda(it) {
    return it.um_1;
  }
  function ChartDetails() {
    ChartDetails_instance = this;
    this.em_1 = RegexOption_IGNORE_CASE_getInstance();
    this.fm_1 = listOf(['TENOR', 'LEAD', 'BARI', 'BARITONE', 'BASS']);
    this.gm_1 = listOf(['SOPRANO', 'ALTO', 'TENOR', 'BASS', 'MEZZO', 'CONTRALTO']);
    this.hm_1 = Regex_init_$Create$_0('\\barr(?:\\.|angement|anged)?(?:\\s+by(?=[A-Z]|\\b)|\\b)[:.]?\\s*', this.em_1);
    this.im_1 = Regex_init_$Create$_0('^(?:words?\\s+(?:and|&)\\s+music|music|lyrics?|words)\\s+by(?:\\b|(?=[A-Z]))[:.]?\\s*|^by\\b[:.]?\\s+', this.em_1);
    this.jm_1 = Regex_init_$Create$_0('^(?:(?:very|quite|not too|fairly|moderately|rather|a little)\\s+)?(?:slow(?:ly)?|steady|steadily|rubato|freely|moderato|andante|allegro|adagio|lento|largo|presto|ballad|swing|lazy swing|bright(?:ly)?|gently|tempo|a tempo|rit\\.*|rall\\.*|with feeling|intro|in two|in one|medium|easy|relaxed|driving|bouncy|fast|up ?tempo|pop ballad)\\b.*|.*(?:\\u2669|=\\s*\\d{2,3}|\\bbpm\\b).*', this.em_1);
    this.km_1 = Regex_init_$Create$_0('[\\s,(]+(?:\\d{1,2}[/.-]\\d{1,2}(?:[/.-]\\d{2,4})?|\\d{1,2}[/.-]\\d{2,4}|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\\.?\\s+\\d{4}|(?:19|20)\\d{2})\\)?\\s*$', this.em_1);
    this.lm_1 = Regex_init_$Create$_0('\\bas\\s+(?:\\w+\\s+){0,2}by\\b.*|\\bfrom\\s+the\\b.*|\\bfeatured\\s+in\\b.*', this.em_1);
    this.mm_1 = Regex_init_$Create$_0('\\bkey\\s+of\\s+([A-G])\\s?([b#\u266D\u266F]?)\\b', this.em_1);
    this.nm_1 = Regex_init_$Create$('[A-Za-z\xC0-\xFF]{3,}');
    this.om_1 = Regex_init_$Create$_0('^(?:page\\s*\\d+|\\d+|copyright.*|all rights reserved.*|\xA9.*|www\\..*|.*\\.com)$', this.em_1);
    this.pm_1 = Regex_init_$Create$("^(Mc|Mac)([A-Z]{2,}[A-Z'.,]*)$");
    this.qm_1 = setOf(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'from', 'in', 'nor', 'of', 'on', 'or', 'the', 'to', 'up', 'with', "o'er", "'n'"]);
    this.rm_1 = Regex_init_$Create$_0('[\\s_.-]+arr(?:anged|angement)?\\.?(?:[\\s_]+by)?[\\s_.]+', this.em_1);
  }
  protoOf(ChartDetails).en = function (runs) {
    if (runs.o())
      return emptyList();
    // Inline function 'kotlin.collections.map' call
    var this_0 = PdfText_instance.en(runs);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var tmp$ret$0 = item.gn(ChartDetails_getInstance().fn(item.um_1));
      destination.e(tmp$ret$0);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = destination.j();
    while (_iterator__ex2g4s_0.k()) {
      var element = _iterator__ex2g4s_0.l();
      // Inline function 'kotlin.text.count' call
      var count = 0;
      var indexedObject = element.um_1;
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(indexedObject)) {
        var element_0 = charSequenceGet(indexedObject, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        if (isLetter(element_0)) {
          count = count + 1 | 0;
        }
      }
      var letters = count;
      if (letters >= 2 && letters >= (element.um_1.length / 3 | 0) && element.um_1.length <= 140) {
        destination_0.e(element);
      }
    }
    return destination_0;
  };
  protoOf(ChartDetails).fn = function (text) {
    var s = text;
    s = Regex_init_$Create$("([A-Za-z\\u00C0-\\u024F])(['\u2019]) (s|t|d|m|ll|re|ve)\\b").s9(s, '$1$2$3');
    s = Regex_init_$Create$("(^|[^A-Za-z\\u00C0-\\u024F.'\u2019])([B-HJ-NP-Z]) ([a-z]{1,3})\\b").s9(s, '$1$2$3');
    s = Regex_init_$Create$("\\b([A-Z]{2,}) ([B-HJ-NP-Z])(?![A-Za-z\\u00C0-\\u024F.'\u2019])").s9(s, '$1$2');
    s = Regex_init_$Create$('\\b([A-Z])\\.([A-Z]) ([A-Z]{2,})\\b').s9(s, '$1. $2$3');
    return s;
  };
  protoOf(ChartDetails).hn = function (lines, fileName, analysis) {
    var music = fromAnalysis(this, analysis);
    var header = !(analysis == null) && analysis.hl_1.o() ? lines : headerLines(this, lines);
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = header.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      // Inline function 'kotlin.text.count' call
      var count = 0;
      var indexedObject = element.um_1;
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(indexedObject)) {
        var element_0 = charSequenceGet(indexedObject, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        if (isLetter(element_0)) {
          count = count + 1 | 0;
        }
      }
      if (count >= 3) {
        destination.e(element);
      }
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = destination.j();
    while (_iterator__ex2g4s_0.k()) {
      var element_1 = _iterator__ex2g4s_0.l();
      if (!(looksLikeCredit(ChartDetails_getInstance(), element_1.um_1) || ChartDetails_getInstance().om_1.n9(element_1.um_1))) {
        destination_0.e(element_1);
      }
    }
    var tmp = destination_0;
    var tmp_0 = ChartDetails$read$lambda;
    var titleLine = maxWithOrNull(tmp, compareBy([tmp_0, ChartDetails$read$lambda_0]));
    var tmp_1;
    if (titleLine == null) {
      tmp_1 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination_1 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_1 = header.j();
      while (_iterator__ex2g4s_1.k()) {
        var element_2 = _iterator__ex2g4s_1.l();
        var tmp_2;
        var tmp_3;
        var tmp_4;
        if (!(element_2 === titleLine) && element_2.wm_1 > titleLine.wm_1 && element_2.wm_1 - titleLine.wm_1 <= titleLine.xm_1 * 1.8) {
          // Inline function 'kotlin.math.abs' call
          var x = element_2.xm_1 - titleLine.xm_1;
          tmp_4 = Math.abs(x) <= titleLine.xm_1 * 0.08;
        } else {
          tmp_4 = false;
        }
        if (tmp_4) {
          tmp_3 = !looksLikeCredit(ChartDetails_getInstance(), element_2.um_1);
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp_2 = !ChartDetails_getInstance().om_1.n9(element_2.um_1);
        } else {
          tmp_2 = false;
        }
        if (tmp_2) {
          destination_1.e(element_2);
        }
      }
      var tmp$ret$12;
      $l$block_0: {
        // Inline function 'kotlin.collections.minByOrNull' call
        var iterator = destination_1.j();
        if (!iterator.k()) {
          tmp$ret$12 = null;
          break $l$block_0;
        }
        var minElem = iterator.l();
        if (!iterator.k()) {
          tmp$ret$12 = minElem;
          break $l$block_0;
        }
        var minValue = minElem.wm_1;
        do {
          var e = iterator.l();
          var v = e.wm_1;
          if (compareTo(minValue, v) > 0) {
            minElem = e;
            minValue = v;
          }
        }
         while (iterator.k());
        tmp$ret$12 = minElem;
      }
      var next = tmp$ret$12;
      var tmp_5;
      if (!(next == null)) {
        // Inline function 'kotlin.text.trim' call
        var this_0 = titleLine.um_1;
        var tmp_6 = toString_0(trim(isCharSequence(this_0) ? this_0 : THROW_CCE())) + ' ';
        // Inline function 'kotlin.text.trim' call
        var this_1 = next.um_1;
        tmp_5 = tmp_6 + toString_0(trim(isCharSequence(this_1) ? this_1 : THROW_CCE()));
      } else {
        tmp_5 = titleLine.um_1;
      }
      tmp_1 = tmp_5;
    }
    var titleText = tmp_1;
    var tmp_7;
    if (titleText == null) {
      tmp_7 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_7 = ChartDetails_getInstance().zm(titleText);
    }
    var tmp2_safe_receiver = tmp_7;
    var tmp_8;
    if (tmp2_safe_receiver == null) {
      tmp_8 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_9;
      if (tmp2_safe_receiver.length >= 2 && !garbled(ChartDetails_getInstance(), tmp2_safe_receiver)) {
        tmp_9 = tmp2_safe_receiver;
      } else {
        tmp_9 = null;
      }
      tmp_8 = tmp_9;
    }
    var tmp3_elvis_lhs = tmp_8;
    var tmp_10;
    if (tmp3_elvis_lhs == null) {
      var tmp_11;
      if (fileName == null) {
        tmp_11 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_11 = ChartDetails_getInstance().in(fileName);
      }
      tmp_10 = tmp_11;
    } else {
      tmp_10 = tmp3_elvis_lhs;
    }
    var title = tmp_10;
    var tmp$ret$26;
    $l$block_1: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s_2 = header.j();
      while (_iterator__ex2g4s_2.k()) {
        var element_3 = _iterator__ex2g4s_2.l();
        if (ChartDetails_getInstance().lm_1.o9(element_3.um_1)) {
          tmp$ret$26 = element_3;
          break $l$block_1;
        }
      }
      tmp$ret$26 = null;
    }
    var tmp5_safe_receiver = tmp$ret$26;
    var tmp_12;
    if (tmp5_safe_receiver == null) {
      tmp_12 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.text.trim' call
      var this_2 = ensureNotNull(ChartDetails_getInstance().lm_1.p9(tmp5_safe_receiver.um_1)).e1();
      tmp_12 = toString_0(trim(isCharSequence(this_2) ? this_2 : THROW_CCE()));
    }
    var performed = tmp_12;
    var tmp$ret$31;
    $l$block_2: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s_3 = header.j();
      while (_iterator__ex2g4s_3.k()) {
        var element_4 = _iterator__ex2g4s_3.l();
        if (ChartDetails_getInstance().im_1.o9(element_4.um_1) && !ChartDetails_getInstance().hm_1.o9(element_4.um_1)) {
          tmp$ret$31 = element_4;
          break $l$block_2;
        }
      }
      tmp$ret$31 = null;
    }
    var tmp6_safe_receiver = tmp$ret$31;
    var tmp_13;
    if (tmp6_safe_receiver == null) {
      tmp_13 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.text.trim' call
      var this_3 = ChartDetails_getInstance().im_1.s9(tmp6_safe_receiver.um_1, '');
      var rest = toString_0(trim(isCharSequence(this_3) ? this_3 : THROW_CCE()));
      var tmp_14;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(rest) === 0) {
        // Inline function 'kotlin.collections.filter' call
        // Inline function 'kotlin.collections.filterTo' call
        var destination_2 = ArrayList_init_$Create$();
        var _iterator__ex2g4s_4 = lines.j();
        while (_iterator__ex2g4s_4.k()) {
          var element_5 = _iterator__ex2g4s_4.l();
          if (read$_anonymous_$under_yk8j2r(tmp6_safe_receiver, element_5) && !looksLikeCredit(ChartDetails_getInstance(), element_5.um_1)) {
            destination_2.e(element_5);
          }
        }
        var tmp$ret$37;
        $l$block_4: {
          // Inline function 'kotlin.collections.minByOrNull' call
          var iterator_0 = destination_2.j();
          if (!iterator_0.k()) {
            tmp$ret$37 = null;
            break $l$block_4;
          }
          var minElem_0 = iterator_0.l();
          if (!iterator_0.k()) {
            tmp$ret$37 = minElem_0;
            break $l$block_4;
          }
          var minValue_0 = minElem_0.wm_1;
          do {
            var e_0 = iterator_0.l();
            var v_0 = e_0.wm_1;
            if (compareTo(minValue_0, v_0) > 0) {
              minElem_0 = e_0;
              minValue_0 = v_0;
            }
          }
           while (iterator_0.k());
          tmp$ret$37 = minElem_0;
        }
        tmp_14 = tmp$ret$37;
      } else {
        tmp_14 = null;
      }
      var below = tmp_14;
      var tmp$ret$41;
      $l$block_5: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s_5 = lines.j();
        while (_iterator__ex2g4s_5.k()) {
          var element_6 = _iterator__ex2g4s_5.l();
          if (read$_anonymous_$under_yk8j2r(tmp6_safe_receiver, element_6) && Regex_init_$Create$_0('^(?:and|&)\\s+\\S', ChartDetails_getInstance().em_1).o9(element_6.um_1)) {
            tmp$ret$41 = element_6;
            break $l$block_5;
          }
        }
        tmp$ret$41 = null;
      }
      var more = tmp$ret$41;
      var tmp_15;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(rest) === 0) {
        var tmp1_safe_receiver = below == null ? null : below.um_1;
        var tmp_16;
        if (tmp1_safe_receiver == null) {
          tmp_16 = null;
        } else {
          // Inline function 'kotlin.text.trim' call
          tmp_16 = toString_0(trim(isCharSequence(tmp1_safe_receiver) ? tmp1_safe_receiver : THROW_CCE()));
        }
        var tmp2_elvis_lhs = tmp_16;
        tmp_15 = tmp2_elvis_lhs == null ? '' : tmp2_elvis_lhs;
      } else {
        tmp_15 = rest;
      }
      var tmp_17 = tmp_15;
      var tmp_18;
      if (more == null) {
        tmp_18 = null;
      } else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.text.trim' call
        var this_4 = more.um_1;
        tmp_18 = ' ' + toString_0(trim(isCharSequence(this_4) ? this_4 : THROW_CCE()));
      }
      var tmp4_elvis_lhs = tmp_18;
      // Inline function 'kotlin.text.trim' call
      var this_5 = tmp_17 + (tmp4_elvis_lhs == null ? '' : tmp4_elvis_lhs);
      tmp_13 = toString_0(trim(isCharSequence(this_5) ? this_5 : THROW_CCE()));
    }
    var tmp7_safe_receiver = tmp_13;
    var tmp_19;
    if (tmp7_safe_receiver == null) {
      tmp_19 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_20;
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(tmp7_safe_receiver) > 0) {
        tmp_20 = tmp7_safe_receiver;
      } else {
        tmp_20 = null;
      }
      tmp_19 = tmp_20;
    }
    var tmp8_safe_receiver = tmp_19;
    var tmp_21;
    if (tmp8_safe_receiver == null) {
      tmp_21 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_21 = ChartDetails_getInstance().zm(ChartDetails_getInstance().ym(tmp8_safe_receiver));
    }
    var composer = tmp_21;
    var tmp_22;
    if (!(titleLine == null)) {
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination_3 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_6 = header.j();
      while (_iterator__ex2g4s_6.k()) {
        var element_7 = _iterator__ex2g4s_6.l();
        var tmp_23;
        var tmp_24;
        var tmp_25;
        var tmp_26;
        var tmp_27;
        var tmp_28;
        var tmp_29;
        var tmp_30;
        if (element_7.wm_1 > titleLine.wm_1 + 1.0 && element_7.xm_1 < titleLine.xm_1 * 0.95 && element_7.xm_1 > titleLine.xm_1 * 0.35) {
          // Inline function 'kotlin.math.abs' call
          var x_0 = element_7.vm_1 - titleLine.vm_1;
          tmp_30 = Math.abs(x_0) <= element_7.xm_1 * 6.0;
        } else {
          tmp_30 = false;
        }
        if (tmp_30) {
          tmp_29 = !looksLikeCredit(ChartDetails_getInstance(), element_7.um_1);
        } else {
          tmp_29 = false;
        }
        if (tmp_29) {
          tmp_28 = !ChartDetails_getInstance().om_1.n9(element_7.um_1);
        } else {
          tmp_28 = false;
        }
        if (tmp_28) {
          tmp_27 = !ChartDetails_getInstance().mm_1.o9(element_7.um_1);
        } else {
          tmp_27 = false;
        }
        if (tmp_27) {
          var tmp_31 = ChartDetails_getInstance().jm_1;
          // Inline function 'kotlin.text.trim' call
          var this_6 = element_7.um_1;
          var tmp$ret$56 = toString_0(trim(isCharSequence(this_6) ? this_6 : THROW_CCE()));
          tmp_26 = !tmp_31.n9(tmp$ret$56);
        } else {
          tmp_26 = false;
        }
        if (tmp_26) {
          tmp_25 = !garbled(ChartDetails_getInstance(), element_7.um_1);
        } else {
          tmp_25 = false;
        }
        if (tmp_25) {
          tmp_24 = ChartDetails_getInstance().nm_1.o9(element_7.um_1);
        } else {
          tmp_24 = false;
        }
        if (tmp_24) {
          var tmp_32;
          if (titleText == null) {
            tmp_32 = true;
          } else {
            // Inline function 'kotlin.text.trim' call
            var this_7 = element_7.um_1;
            var tmp$ret$57 = toString_0(trim(isCharSequence(this_7) ? this_7 : THROW_CCE()));
            tmp_32 = !contains(titleText, tmp$ret$57);
          }
          tmp_23 = tmp_32;
        } else {
          tmp_23 = false;
        }
        if (tmp_23) {
          destination_3.e(element_7);
        }
      }
      var tmp_33 = destination_3;
      var tmp_34 = ChartDetails$read$lambda_1;
      var tmp9_safe_receiver = minWithOrNull(tmp_33, compareBy([tmp_34, ChartDetails$read$lambda_2]));
      var tmp10_safe_receiver = tmp9_safe_receiver == null ? null : tmp9_safe_receiver.um_1;
      var tmp_35;
      if (tmp10_safe_receiver == null) {
        tmp_35 = null;
      } else {
        // Inline function 'kotlin.text.trim' call
        tmp_35 = toString_0(trim(isCharSequence(tmp10_safe_receiver) ? tmp10_safe_receiver : THROW_CCE()));
      }
      tmp_22 = tmp_35;
    } else {
      tmp_22 = null;
    }
    var strapline = tmp_22;
    var tmp12_elvis_lhs = performed == null ? strapline : performed;
    var tmp_36;
    if (tmp12_elvis_lhs == null) {
      var tmp_37;
      if (composer == null) {
        tmp_37 = null;
      } else {
        // Inline function 'kotlin.takeIf' call
        var tmp_38;
        var containsArg = composer.length;
        if (2 <= containsArg ? containsArg <= 60 : false) {
          tmp_38 = composer;
        } else {
          tmp_38 = null;
        }
        tmp_37 = tmp_38;
      }
      tmp_36 = tmp_37;
    } else {
      tmp_36 = tmp12_elvis_lhs;
    }
    var subtitle = tmp_36;
    // Inline function 'kotlin.text.isNullOrEmpty' call
    var this_8 = subtitle;
    if (!(this_8 == null || charSequenceLength(this_8) === 0)) {
      var c = charSequenceGet(subtitle, 0);
      var tmp32 = isLowerCase(c) ? uppercaseChar(c) : c;
      // Inline function 'kotlin.text.substring' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.text.plus' call
      var other = subtitle.substring(1);
      subtitle = toString_1(tmp32) + other;
    }
    var tmp14_elvis_lhs = arrangerOf(this, header);
    var tmp_39;
    if (tmp14_elvis_lhs == null) {
      var tmp_40;
      if (fileName == null) {
        tmp_40 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_40 = ChartDetails_getInstance().jn(fileName);
      }
      tmp_39 = tmp_40;
    } else {
      tmp_39 = tmp14_elvis_lhs;
    }
    var arranger = tmp_39;
    var tmp16_elvis_lhs = voicingFromText(this, lines);
    var voicing = tmp16_elvis_lhs == null ? music.al_1 : tmp16_elvis_lhs;
    var categories = ArrayList_init_$Create$();
    if (!(voicing == null) && startsWith(voicing, 'TTBB')) {
      categories.e(to('Genre', 'Barbershop'));
    }
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var all = joinToString(lines, ' ', VOID, VOID, VOID, VOID, ChartDetails$read$lambda_3).toLowerCase();
    if (contains(all, 'quartet')) {
      categories.e(to('Ensemble', 'Quartet'));
    } else if (contains(all, 'chorus')) {
      categories.e(to('Ensemble', 'Chorus'));
    } else if (!(voicing == null)) {
      categories.e(to('Ensemble', startsWith(voicing, 'TTBB') ? 'Chorus' : 'Mixed chorus'));
    }
    var tmp$ret$73;
    $l$block_6: {
      // Inline function 'kotlin.collections.firstNotNullOfOrNull' call
      var _iterator__ex2g4s_7 = lines.j();
      while (_iterator__ex2g4s_7.k()) {
        var element_8 = _iterator__ex2g4s_7.l();
        var result = ChartDetails_getInstance().mm_1.p9(element_8.um_1);
        if (!(result == null)) {
          tmp$ret$73 = result;
          break $l$block_6;
        }
      }
      tmp$ret$73 = null;
    }
    var keyMatch = tmp$ret$73;
    var tmp_41;
    if (keyMatch == null) {
      tmp_41 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.text.uppercase' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp_41 = keyMatch.pa().n(1).toUpperCase() + replace(replace(keyMatch.pa().n(2), _Char___init__impl__6a9atx(9837), _Char___init__impl__6a9atx(98)), _Char___init__impl__6a9atx(9839), _Char___init__impl__6a9atx(35));
    }
    var printedKey = tmp_41;
    var tmp18_elvis_lhs = music.bl_1;
    var tmp_42;
    if (tmp18_elvis_lhs == null) {
      var tmp_43;
      if (printedKey == null) {
        tmp_43 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_43 = printedKey + ' major';
      }
      tmp_42 = tmp_43;
    } else {
      tmp_42 = tmp18_elvis_lhs;
    }
    var key = tmp_42;
    var tmp20_elvis_lhs = music.cl_1;
    var tmp_44;
    if (tmp20_elvis_lhs == null) {
      var tmp_45;
      if (printedKey == null) {
        tmp_45 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_45 = printedKey + '4';
      }
      tmp_44 = tmp_45;
    } else {
      tmp_44 = tmp20_elvis_lhs;
    }
    var startingPitch = tmp_44;
    var tmp22_safe_receiver = subtitle;
    var tmp_46;
    if (tmp22_safe_receiver == null) {
      tmp_46 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_47;
      if (!equals_0(tmp22_safe_receiver, title, true)) {
        tmp_47 = tmp22_safe_receiver;
      } else {
        tmp_47 = null;
      }
      tmp_46 = tmp_47;
    }
    return new Suggestion(title, tmp_46, arranger, voicing, key, startingPitch, distinct(categories));
  };
  protoOf(ChartDetails).kn = function (pages, fileName) {
    var tmp0_elvis_lhs = combine$first(pages, ChartDetails$combine$lambda);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var tmp_0;
      if (fileName == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_0 = ChartDetails_getInstance().in(fileName);
      }
      tmp = tmp_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var title = tmp;
    var tmp_1 = combine$first(pages, ChartDetails$combine$lambda_0(title));
    var tmp2_elvis_lhs = combine$first(pages, ChartDetails$combine$lambda_1);
    var tmp_2;
    if (tmp2_elvis_lhs == null) {
      var tmp_3;
      if (fileName == null) {
        tmp_3 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_3 = ChartDetails_getInstance().jn(fileName);
      }
      tmp_2 = tmp_3;
    } else {
      tmp_2 = tmp2_elvis_lhs;
    }
    var tmp_4 = tmp_2;
    var tmp_5 = combine$first(pages, ChartDetails$combine$lambda_2);
    var tmp_6 = combine$first(pages, ChartDetails$combine$lambda_3);
    var tmp_7 = combine$first(pages, ChartDetails$combine$lambda_4);
    // Inline function 'kotlin.collections.flatMap' call
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = pages.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      var list = element.zk_1;
      addAll(destination, list);
    }
    // Inline function 'kotlin.collections.distinctBy' call
    var set = HashSet_init_$Create$();
    var list_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = destination.j();
    while (_iterator__ex2g4s_0.k()) {
      var e = _iterator__ex2g4s_0.l();
      var key = e.gc_1;
      if (set.e(key)) {
        list_0.e(e);
      }
    }
    return new Suggestion(title, tmp_1, tmp_4, tmp_5, tmp_6, tmp_7, list_0);
  };
  protoOf(ChartDetails).sm = function (fifths) {
    return this.tm(fifths) + ' major';
  };
  protoOf(ChartDetails).tm = function (fifths) {
    switch (fifths) {
      case -7:
        return 'Cb';
      case -6:
        return 'Gb';
      case -5:
        return 'Db';
      case -4:
        return 'Ab';
      case -3:
        return 'Eb';
      case -2:
        return 'Bb';
      case -1:
        return 'F';
      case 1:
        return 'G';
      case 2:
        return 'D';
      case 3:
        return 'A';
      case 4:
        return 'E';
      case 5:
        return 'B';
      case 6:
        return 'F#';
      case 7:
        return 'C#';
      default:
        return 'C';
    }
  };
  protoOf(ChartDetails).in = function (fileName) {
    // Inline function 'kotlin.let' call
    var it = substringBeforeLast(fileName, _Char___init__impl__6a9atx(46), fileName);
    // Inline function 'kotlin.let' call
    var it_0 = ChartDetails_getInstance().rm_1.ba(it).n(0);
    // Inline function 'kotlin.let' call
    var it_1 = Regex_init_$Create$('([a-z])([A-Z])').s9(it_0, '$1 $2');
    // Inline function 'kotlin.let' call
    var it_2 = replace(it_1, _Char___init__impl__6a9atx(95), _Char___init__impl__6a9atx(32));
    // Inline function 'kotlin.let' call
    var it_3 = Regex_init_$Create$('[-\u2013]+').s9(it_2, ' ');
    // Inline function 'kotlin.let' call
    var it_4 = Regex_init_$Create$_0('\\b(final|draft|copy|scan|v\\d+(?:\\.\\d+)*|rev\\s*\\d+|\\(\\d+\\))\\b', ChartDetails_getInstance().em_1).s9(it_3, ' ');
    // Inline function 'kotlin.let' call
    var it_5 = Regex_init_$Create$('^\\s*\\d{4,}\\s+').s9(it_4, '');
    // Inline function 'kotlin.let' call
    var it_6 = Regex_init_$Create$('\\s+\\d{1,2}\\s*$').s9(it_5, '');
    // Inline function 'kotlin.let' call
    var it_7 = Regex_init_$Create$('^\\s*\\d{1,3}[.)]?\\s+').s9(it_6, '');
    // Inline function 'kotlin.text.trim' call
    var this_0 = Regex_init_$Create$('\\s+').s9(it_7, ' ');
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var cleaned = toString_0(trim(isCharSequence(this_0) ? this_0 : THROW_CCE())).toUpperCase();
    // Inline function 'kotlin.takeIf' call
    var this_1 = this.zm(cleaned);
    var tmp;
    if (this_1.length >= 2) {
      tmp = this_1;
    } else {
      tmp = null;
    }
    return tmp;
  };
  protoOf(ChartDetails).jn = function (fileName) {
    var s = substringBeforeLast(fileName, _Char___init__impl__6a9atx(46), fileName);
    var parts = this.rm_1.ba(s);
    if (parts.m() < 2)
      return null;
    // Inline function 'kotlin.text.trim' call
    var this_0 = Regex_init_$Create$('\\s+').s9(Regex_init_$Create$('\\s+\\d{1,2}\\s*$').s9(replace(parts.n(1), _Char___init__impl__6a9atx(95), _Char___init__impl__6a9atx(32)), ''), ' ');
    var name = toString_0(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
    // Inline function 'kotlin.takeIf' call
    var tmp;
    var tmp_0;
    var containsArg = name.length;
    if (3 <= containsArg ? containsArg <= 40 : false) {
      var tmp$ret$2;
      $l$block: {
        // Inline function 'kotlin.text.any' call
        var inductionVariable = 0;
        while (inductionVariable < charSequenceLength(name)) {
          var element = charSequenceGet(name, inductionVariable);
          inductionVariable = inductionVariable + 1 | 0;
          if (isLetter(element)) {
            tmp$ret$2 = true;
            break $l$block;
          }
        }
        tmp$ret$2 = false;
      }
      tmp_0 = tmp$ret$2;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = name;
    } else {
      tmp = null;
    }
    return tmp;
  };
  protoOf(ChartDetails).zm = function (raw) {
    // Inline function 'kotlin.text.trim' call
    var tmp$ret$0 = toString_0(trim(isCharSequence(raw) ? raw : THROW_CCE()));
    // Inline function 'kotlin.text.trim' call
    var this_0 = trim_0(tmp$ret$0, charArrayOf([_Char___init__impl__6a9atx(34), _Char___init__impl__6a9atx(8220), _Char___init__impl__6a9atx(8221)]));
    var s = toString_0(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(s) === 0)
      return s;
    // Inline function 'kotlin.text.filter' call
    // Inline function 'kotlin.text.filterTo' call
    var destination = StringBuilder_init_$Create$();
    var inductionVariable = 0;
    var last = charSequenceLength(s);
    if (inductionVariable < last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = charSequenceGet(s, index);
        if (isLetter(element)) {
          destination.f7(element);
        }
      }
       while (inductionVariable < last);
    var letters = destination.toString();
    if (letters.length < 4)
      return s;
    // Inline function 'kotlin.text.count' call
    var count = 0;
    var inductionVariable_0 = 0;
    while (inductionVariable_0 < charSequenceLength(letters)) {
      var element_0 = charSequenceGet(letters, inductionVariable_0);
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      if (isLowerCase(element_0)) {
        count = count + 1 | 0;
      }
    }
    if (count > letters.length * 0.2)
      return s;
    // Inline function 'kotlin.collections.mapIndexed' call
    var this_1 = split(s, [' ']);
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var index_0 = 0;
    var _iterator__ex2g4s = this_1.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var _unary__edvuaz = index_0;
      index_0 = _unary__edvuaz + 1 | 0;
      var i = checkIndexOverflow(_unary__edvuaz);
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var lower = item.toLowerCase();
      var tmp;
      if (item.length <= 1) {
        tmp = item;
      } else if (Regex_init_$Create$('[a-z]\\.').n9(lower)) {
        // Inline function 'kotlin.text.uppercase' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp = lower.toUpperCase();
      } else if (ChartDetails_getInstance().qm_1.z(trim_0(lower, charArrayOf([_Char___init__impl__6a9atx(40), _Char___init__impl__6a9atx(41), _Char___init__impl__6a9atx(44), _Char___init__impl__6a9atx(46), _Char___init__impl__6a9atx(33), _Char___init__impl__6a9atx(63)]))) && i > 0) {
        tmp = lower;
      } else if (contains_0(trimEnd(lower, charArrayOf([_Char___init__impl__6a9atx(46)])), _Char___init__impl__6a9atx(46))) {
        var tmp_0 = split_0(lower, charArrayOf([_Char___init__impl__6a9atx(46)]));
        tmp = joinToString(tmp_0, '.', VOID, VOID, VOID, VOID, ChartDetails$tidyTitle$lambda);
      } else if (ChartDetails_getInstance().pm_1.n9(item)) {
        // Inline function 'kotlin.let' call
        var m = ensureNotNull(ChartDetails_getInstance().pm_1.p9(item));
        var tmp_1 = m.pa().n(1) + toString_1(charSequenceGet(m.pa().n(2), 0));
        // Inline function 'kotlin.text.substring' call
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.text.lowercase' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp = tmp_1 + m.pa().n(2).substring(1).toLowerCase();
      } else {
        var tmp_2 = split_0(lower, charArrayOf([_Char___init__impl__6a9atx(45)]));
        tmp = joinToString(tmp_2, '-', VOID, VOID, VOID, VOID, ChartDetails$tidyTitle$lambda_0);
      }
      var tmp$ret$18 = tmp;
      destination_0.e(tmp$ret$18);
    }
    return joinToString(destination_0, ' ');
  };
  protoOf(ChartDetails).ym = function (s) {
    // Inline function 'kotlin.text.trim' call
    var tmp$ret$0 = toString_0(trim(isCharSequence(s) ? s : THROW_CCE()));
    // Inline function 'kotlin.text.trim' call
    var this_0 = this.km_1.s9(tmp$ret$0, '');
    var tmp$ret$1 = toString_0(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
    // Inline function 'kotlin.text.trim' call
    var this_1 = trim_0(tmp$ret$1, charArrayOf([_Char___init__impl__6a9atx(44), _Char___init__impl__6a9atx(59)]));
    return toString_0(trim(isCharSequence(this_1) ? this_1 : THROW_CCE()));
  };
  var ChartDetails_instance;
  function ChartDetails_getInstance() {
    if (ChartDetails_instance == null)
      new ChartDetails();
    return ChartDetails_instance;
  }
  function sampleBilinear($this, image, x, y) {
    if (x < 0.0 || y < 0.0 || x > image.ln_1 - 1.0 || y > image.mn_1 - 1.0)
      return -1;
    var x0 = numberToInt(x);
    var y0 = numberToInt(y);
    var tmp0 = x0 + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = image.ln_1 - 1 | 0;
    var x1 = Math.min(tmp0, b);
    var tmp2 = y0 + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_0 = image.mn_1 - 1 | 0;
    var y1 = Math.min(tmp2, b_0);
    var fx = x - x0;
    var fy = y - y0;
    var a = image.on(x0, y0);
    var b_1 = image.on(x1, y0);
    var c = image.on(x0, y1);
    var d = image.on(x1, y1);
    var top = a + (b_1 - a | 0) * fx;
    var bottom = c + (d - c | 0) * fx;
    return toByte(coerceIn(roundToInt(top + (bottom - top) * fy), 0, 255));
  }
  function estimateSlope$sharpness(h, n, ya, xa, slope) {
    var hist = new Int32Array(h + 1 | 0);
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.math.roundToInt' call
        var this_0 = ya[i] - xa[i] * slope;
        var row = roundToInt(this_0);
        if (0 <= row ? row <= h : false) {
          hist[row] = hist[row] + 1 | 0;
        }
      }
       while (inductionVariable < n);
    var sum = 0.0;
    var inductionVariable_0 = 0;
    var last = hist.length;
    while (inductionVariable_0 < last) {
      var c = hist[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      sum = sum + imul(c, c);
    }
    return sum;
  }
  function Deskew() {
    this.pn_1 = 0.0015;
    this.qn_1 = 0.045;
  }
  protoOf(Deskew).rn = function (image, inkThreshold) {
    // Inline function 'kotlin.math.max' call
    var b = image.ln_1 / 700 | 0;
    var step = Math.max(1, b);
    var w = image.ln_1;
    var h = image.mn_1;
    var xs = ArrayList_init_$Create$_0(65536);
    var ys = ArrayList_init_$Create$_0(65536);
    var inductionVariable = 0;
    if (inductionVariable < h)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var x = 0;
        while (x < w) {
          if (image.on(x, y) < inkThreshold) {
            xs.e(x);
            ys.e(y);
          }
          x = x + step | 0;
        }
      }
       while (inductionVariable < h);
    if (xs.m() < 500)
      return 0.0;
    var n = xs.m();
    var tmp = 0;
    var tmp_0 = new Int32Array(n);
    while (tmp < n) {
      var tmp_1 = tmp;
      tmp_0[tmp_1] = xs.n(tmp_1);
      tmp = tmp + 1 | 0;
    }
    var xa = tmp_0;
    var tmp_2 = 0;
    var tmp_3 = new Int32Array(n);
    while (tmp_2 < n) {
      var tmp_4 = tmp_2;
      tmp_3[tmp_4] = ys.n(tmp_4);
      tmp_2 = tmp_2 + 1 | 0;
    }
    var ya = tmp_3;
    var best = 0.0;
    var bestScore = estimateSlope$sharpness(h, n, ya, xa, 0.0);
    var s = -0.045;
    while (s <= 0.045) {
      var score = estimateSlope$sharpness(h, n, ya, xa, s);
      if (score > bestScore) {
        bestScore = score;
        best = s;
      }
      s = s + 0.003;
    }
    var fine = best - 0.003;
    while (fine <= best + 0.003) {
      var score_0 = estimateSlope$sharpness(h, n, ya, xa, fine);
      if (score_0 > bestScore) {
        bestScore = score_0;
        best = fine;
      }
      fine = fine + 5.0E-4;
    }
    return best;
  };
  protoOf(Deskew).sn = function (image, slope) {
    // Inline function 'kotlin.math.atan' call
    var angle = Math.atan(slope);
    var w = image.ln_1;
    var h = image.mn_1;
    var out = new Int8Array(imul(w, h));
    var cx = (w - 1 | 0) / 2.0;
    var cy = (h - 1 | 0) / 2.0;
    // Inline function 'kotlin.math.cos' call
    var cosA = Math.cos(angle);
    // Inline function 'kotlin.math.sin' call
    var sinA = Math.sin(angle);
    var inductionVariable = 0;
    if (inductionVariable < h)
      do {
        var yo = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var dy = yo - cy;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < w)
          do {
            var xo = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var dx = xo - cx;
            var xs = dx * cosA + cx - dy * sinA;
            var ys = dx * sinA + cy + dy * cosA;
            out[imul(yo, w) + xo | 0] = sampleBilinear(this, image, xs, ys);
          }
           while (inductionVariable_0 < w);
      }
       while (inductionVariable < h);
    return new GrayImage(w, h, out);
  };
  protoOf(Deskew).tn = function (x, y, slope, width, height) {
    // Inline function 'kotlin.math.atan' call
    var angle = Math.atan(slope);
    var cx = (width - 1 | 0) / 2.0;
    var cy = (height - 1 | 0) / 2.0;
    // Inline function 'kotlin.math.cos' call
    var cosA = Math.cos(angle);
    // Inline function 'kotlin.math.sin' call
    var sinA = Math.sin(angle);
    var dx = x - cx;
    var dy = y - cy;
    return to(dx * cosA + cx - dy * sinA, dx * sinA + cy + dy * cosA);
  };
  protoOf(Deskew).un = function (slope) {
    // Inline function 'kotlin.math.atan' call
    return Math.atan(slope) * 180.0 / 3.141592653589793;
  };
  protoOf(Deskew).vn = function (slope) {
    // Inline function 'kotlin.math.abs' call
    return Math.abs(slope) >= 0.0015;
  };
  var Deskew_instance;
  function Deskew_getInstance() {
    return Deskew_instance;
  }
  function Member(convW, convB, d1w, d1b, d2w, d2b) {
    this.wn_1 = convW;
    this.xn_1 = convB;
    this.yn_1 = d1w;
    this.zn_1 = d1b;
    this.ao_1 = d2w;
    this.bo_1 = d2b;
  }
  function run($this, m, input, inputOffset, out) {
    var w = $this.co_1;
    var h = $this.do_1;
    var cin = 1;
    var src = $this.jo_1;
    var dst = $this.ko_1;
    var inductionVariable = 0;
    var last = imul(w, h);
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        src[i] = input[inputOffset + i | 0];
      }
       while (inductionVariable < last);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 3)
      do {
        var l = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var cout = $this.eo_1[l];
        conv3x3Relu($this, src, cin, w, h, m.wn_1.n(l), m.xn_1.n(l), cout, dst);
        var pw = w / 2 | 0;
        var ph = h / 2 | 0;
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < cout)
          do {
            var c = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var base = imul(imul(c, w), h);
            var ob = imul(imul(c, pw), ph);
            var inductionVariable_2 = 0;
            if (inductionVariable_2 < ph)
              do {
                var y = inductionVariable_2;
                inductionVariable_2 = inductionVariable_2 + 1 | 0;
                var inductionVariable_3 = 0;
                if (inductionVariable_3 < pw)
                  do {
                    var x = inductionVariable_3;
                    inductionVariable_3 = inductionVariable_3 + 1 | 0;
                    var i_0 = (base + imul(imul(2, y), w) | 0) + imul(2, x) | 0;
                    var tmp = (ob + imul(y, pw) | 0) + x | 0;
                    var tmp0 = dst[i_0];
                    // Inline function 'kotlin.comparisons.maxOf' call
                    var b = dst[i_0 + 1 | 0];
                    var tmp4 = Math.max(tmp0, b);
                    var tmp2 = dst[i_0 + w | 0];
                    // Inline function 'kotlin.comparisons.maxOf' call
                    var b_0 = dst[(i_0 + w | 0) + 1 | 0];
                    // Inline function 'kotlin.comparisons.maxOf' call
                    var b_1 = Math.max(tmp2, b_0);
                    src[tmp] = Math.max(tmp4, b_1);
                  }
                   while (inductionVariable_3 < pw);
              }
               while (inductionVariable_2 < ph);
          }
           while (inductionVariable_1 < cout);
        w = pw;
        h = ph;
        cin = cout;
      }
       while (inductionVariable_0 < 3);
    var hid = dst;
    var inductionVariable_4 = 0;
    var last_0 = $this.fo_1;
    if (inductionVariable_4 < last_0)
      do {
        var j = inductionVariable_4;
        inductionVariable_4 = inductionVariable_4 + 1 | 0;
        var s = m.zn_1[j];
        var row = imul(j, $this.ho_1);
        var inductionVariable_5 = 0;
        var last_1 = $this.ho_1;
        if (inductionVariable_5 < last_1)
          do {
            var i_1 = inductionVariable_5;
            inductionVariable_5 = inductionVariable_5 + 1 | 0;
            s = s + m.yn_1[row + i_1 | 0] * src[i_1];
          }
           while (inductionVariable_5 < last_1);
        hid[j] = s > 0.0 ? s : 0.0;
      }
       while (inductionVariable_4 < last_0);
    var mx = -Infinity;
    var inductionVariable_6 = 0;
    var last_2 = $this.go_1;
    if (inductionVariable_6 < last_2)
      do {
        var k = inductionVariable_6;
        inductionVariable_6 = inductionVariable_6 + 1 | 0;
        var s_0 = m.bo_1[k];
        var row_0 = imul(k, $this.fo_1);
        var inductionVariable_7 = 0;
        var last_3 = $this.fo_1;
        if (inductionVariable_7 < last_3)
          do {
            var j_0 = inductionVariable_7;
            inductionVariable_7 = inductionVariable_7 + 1 | 0;
            s_0 = s_0 + m.ao_1[row_0 + j_0 | 0] * hid[j_0];
          }
           while (inductionVariable_7 < last_3);
        out[k] = s_0;
        if (s_0 > mx)
          mx = s_0;
      }
       while (inductionVariable_6 < last_2);
    var sum = 0.0;
    var inductionVariable_8 = 0;
    var last_4 = $this.go_1;
    if (inductionVariable_8 < last_4)
      do {
        var k_0 = inductionVariable_8;
        inductionVariable_8 = inductionVariable_8 + 1 | 0;
        // Inline function 'kotlin.math.exp' call
        var x_0 = out[k_0] - mx;
        out[k_0] = Math.exp(x_0);
        sum = sum + out[k_0];
      }
       while (inductionVariable_8 < last_4);
    var inductionVariable_9 = 0;
    var last_5 = $this.go_1;
    if (inductionVariable_9 < last_5)
      do {
        var k_1 = inductionVariable_9;
        inductionVariable_9 = inductionVariable_9 + 1 | 0;
        out[k_1] = out[k_1] / sum;
      }
       while (inductionVariable_9 < last_5);
    return out;
  }
  function conv3x3Relu($this, src, cin, w, h, wt, b, cout, dst) {
    var plane = imul(w, h);
    var inductionVariable = 0;
    if (inductionVariable < cout)
      do {
        var co = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var ob = imul(co, plane);
        var bias = b[co];
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < plane)
          do {
            var i = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            dst[ob + i | 0] = bias;
          }
           while (inductionVariable_0 < plane);
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < cin)
          do {
            var ci = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var ib = imul(ci, plane);
            var kb = imul(imul(co, cin) + ci | 0, 9);
            var inductionVariable_2 = 0;
            if (inductionVariable_2 < 3)
              do {
                var ky = inductionVariable_2;
                inductionVariable_2 = inductionVariable_2 + 1 | 0;
                var dy = ky - 1 | 0;
                var y0 = dy < 0 ? 1 : 0;
                var y1 = dy > 0 ? h - 1 | 0 : h;
                var inductionVariable_3 = 0;
                if (inductionVariable_3 < 3)
                  $l$loop: do {
                    var kx = inductionVariable_3;
                    inductionVariable_3 = inductionVariable_3 + 1 | 0;
                    var k = wt[(kb + imul(ky, 3) | 0) + kx | 0];
                    if (k === 0.0)
                      continue $l$loop;
                    var dx = kx - 1 | 0;
                    var x0 = dx < 0 ? 1 : 0;
                    var x1 = dx > 0 ? w - 1 | 0 : w;
                    var inductionVariable_4 = y0;
                    if (inductionVariable_4 < y1)
                      do {
                        var y = inductionVariable_4;
                        inductionVariable_4 = inductionVariable_4 + 1 | 0;
                        var orow = ob + imul(y, w) | 0;
                        var irow = (ib + imul(y + dy | 0, w) | 0) + dx | 0;
                        var inductionVariable_5 = x0;
                        if (inductionVariable_5 < x1)
                          do {
                            var x = inductionVariable_5;
                            inductionVariable_5 = inductionVariable_5 + 1 | 0;
                            var _index_0__fvwizt = orow + x | 0;
                            dst[_index_0__fvwizt] = dst[_index_0__fvwizt] + k * src[irow + x | 0];
                          }
                           while (inductionVariable_5 < x1);
                      }
                       while (inductionVariable_4 < y1);
                  }
                   while (inductionVariable_3 < 3);
              }
               while (inductionVariable_2 < 3);
          }
           while (inductionVariable_1 < cin);
        var inductionVariable_6 = 0;
        if (inductionVariable_6 < plane)
          do {
            var i_0 = inductionVariable_6;
            inductionVariable_6 = inductionVariable_6 + 1 | 0;
            if (dst[ob + i_0 | 0] < 0.0) {
              dst[ob + i_0 | 0] = 0.0;
            }
          }
           while (inductionVariable_6 < plane);
      }
       while (inductionVariable < cout);
  }
  function Companion() {
  }
  protoOf(Companion).mo = function (b64) {
    var bytes = Default_getInstance().wd(b64);
    var out = new Float32Array(bytes.length / 4 | 0);
    var inductionVariable = 0;
    var last = out.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var bits = bytes[imul(4, i)] & 255 | (bytes[imul(4, i) + 1 | 0] & 255) << 8 | (bytes[imul(4, i) + 2 | 0] & 255) << 16 | (bytes[imul(4, i) + 3 | 0] & 255) << 24;
        // Inline function 'kotlin.fromBits' call
        out[i] = floatFromBits(bits);
      }
       while (inductionVariable <= last);
    return out;
  };
  var Companion_instance;
  function Companion_getInstance() {
    return Companion_instance;
  }
  function GlyphNet(width, height, channels, hidden, classes, weights) {
    this.co_1 = width;
    this.do_1 = height;
    this.eo_1 = channels;
    this.fo_1 = hidden;
    this.go_1 = classes;
    this.ho_1 = imul(imul(this.eo_1[2], this.do_1 / 8 | 0), this.co_1 / 8 | 0);
    this.jo_1 = new Float32Array(imul(imul(max(this.eo_1), this.co_1), this.do_1));
    this.ko_1 = new Float32Array(imul(imul(max(this.eo_1), this.co_1), this.do_1));
    this.lo_1 = new Float32Array(this.go_1);
    // Inline function 'kotlin.collections.isNotEmpty' call
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!!weights.o()) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString_0(message));
    }
    var tmp = this;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(weights, 10));
    var _iterator__ex2g4s = weights.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var o = 0;
      var cin = 1;
      var cw = ArrayList_init_$Create$();
      var cb = ArrayList_init_$Create$();
      var inductionVariable = 0;
      if (inductionVariable < 3)
        do {
          var l = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var n = imul(imul(this.eo_1[l], cin), 9);
          cw.e(copyOfRange(item, o, o + n | 0));
          o = o + n | 0;
          cb.e(copyOfRange(item, o, o + this.eo_1[l] | 0));
          o = o + this.eo_1[l] | 0;
          cin = this.eo_1[l];
        }
         while (inductionVariable < 3);
      var d1w = copyOfRange(item, o, o + imul(this.fo_1, this.ho_1) | 0);
      o = o + imul(this.fo_1, this.ho_1) | 0;
      var d1b = copyOfRange(item, o, o + this.fo_1 | 0);
      o = o + this.fo_1 | 0;
      var d2w = copyOfRange(item, o, o + imul(this.go_1, this.fo_1) | 0);
      o = o + imul(this.go_1, this.fo_1) | 0;
      var d2b = copyOfRange(item, o, o + this.go_1 | 0);
      o = o + this.go_1 | 0;
      // Inline function 'kotlin.require' call
      if (!(o === item.length)) {
        var message_0 = 'GlyphNet: expected ' + o + ' weights, got ' + item.length;
        throw IllegalArgumentException_init_$Create$(toString_0(message_0));
      }
      var tmp$ret$6 = new Member(cw, cb, d1w, d1b, d2w, d2b);
      destination.e(tmp$ret$6);
    }
    tmp.io_1 = destination;
  }
  protoOf(GlyphNet).no = function (input, inputOffset, out) {
    if (this.io_1.m() === 1)
      return run(this, this.io_1.n(0), input, inputOffset, out);
    var inductionVariable = 0;
    var last = this.go_1;
    if (inductionVariable < last)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        out[k] = 0.0;
      }
       while (inductionVariable < last);
    var _iterator__ex2g4s = this.io_1.j();
    while (_iterator__ex2g4s.k()) {
      var m = _iterator__ex2g4s.l();
      run(this, m, input, inputOffset, this.lo_1);
      var inductionVariable_0 = 0;
      var last_0 = this.go_1;
      if (inductionVariable_0 < last_0)
        do {
          var k_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          out[k_0] = out[k_0] + this.lo_1[k_0];
        }
         while (inductionVariable_0 < last_0);
    }
    var inductionVariable_1 = 0;
    var last_1 = this.go_1;
    if (inductionVariable_1 < last_1)
      do {
        var k_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        out[k_1] = out[k_1] / this.io_1.m();
      }
       while (inductionVariable_1 < last_1);
    return out;
  };
  function GlyphWeights() {
    GlyphWeights_instance = this;
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.oo_1 = new Int32Array([8, 16, 16]);
    this.po_1 = 32;
    var tmp_0 = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_0.qo_1 = new Int32Array([8, 16, 16]);
    this.ro_1 = 32;
    var tmp_1 = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_2 = ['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'];
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$7 = ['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'];
    tmp_1.so_1 = listOf([tmp_2, tmp$ret$7]);
    var tmp_3 = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_4 = ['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'];
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$13 = ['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'];
    tmp_3.to_1 = listOf([tmp_4, tmp$ret$13]);
  }
  var GlyphWeights_instance;
  function GlyphWeights_getInstance() {
    if (GlyphWeights_instance == null)
      new GlyphWeights();
    return GlyphWeights_instance;
  }
  function Spot(x, y, step) {
    this.uo_1 = x;
    this.vo_1 = y;
    this.wo_1 = step;
  }
  function HeadCandidates() {
    this.xo_1 = 0.2;
  }
  protoOf(HeadCandidates).yo = function (band, staff, x0, x1, stepsAbove, stepsBelow) {
    var sp = staff.nj();
    var stride = sp * 0.2;
    var n = numberToInt((x1 - x0 | 0) / stride) + 1 | 0;
    if (n <= 2)
      return emptyList();
    var d = new Float32Array(n);
    var out = ArrayList_init_$Create$();
    var inductionVariable = -stepsBelow | 0;
    var last = 8 + stepsAbove | 0;
    if (inductionVariable <= last)
      $l$loop: do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var y = staff.sk() - k * sp / 2.0;
        if (y - 0.4 * sp < band.zo_1 || y + 0.4 * sp > (band.ap_1 + 1 | 0))
          continue $l$loop;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < n)
          do {
            var i = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var x = x0 + i * stride;
            d[i] = band.fp(x - 0.55 * sp, y - 0.4 * sp, x + 0.55 * sp, y + 0.4 * sp);
          }
           while (inductionVariable_0 < n);
        var last_0 = -1;
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < n)
          $l$loop_2: do {
            var i_0 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var v = d[i_0];
            if (v < 0.2)
              continue $l$loop_2;
            var peak = true;
            // Inline function 'kotlin.math.max' call
            var b = i_0 - 1 | 0;
            var inductionVariable_2 = Math.max(0, b);
            var tmp2 = n - 1 | 0;
            // Inline function 'kotlin.math.min' call
            var b_0 = i_0 + 1 | 0;
            var last_1 = Math.min(tmp2, b_0);
            if (inductionVariable_2 <= last_1)
              $l$loop_1: do {
                var j = inductionVariable_2;
                inductionVariable_2 = inductionVariable_2 + 1 | 0;
                if (d[j] > v || (d[j] === v && j < i_0)) {
                  peak = false;
                  break $l$loop_1;
                }
              }
               while (!(j === last_1));
            if (!peak)
              continue $l$loop_2;
            var x_0 = x0 + i_0 * stride;
            if (last_0 >= 0) {
              var gap = (i_0 - last_0 | 0) * stride;
              if (gap >= 0.9 * sp && gap <= 1.9 * sp) {
                out.e(new Spot(x0 + (i_0 + last_0 | 0) / 2.0 * stride, y, k));
              }
            }
            out.e(new Spot(x_0, y, k));
            last_0 = i_0;
          }
           while (inductionVariable_1 < n);
      }
       while (!(k === last));
    return out;
  };
  protoOf(HeadCandidates).gp = function (band, staff, x0, x1, stepsAbove, stepsBelow, $super) {
    stepsAbove = stepsAbove === VOID ? 10 : stepsAbove;
    stepsBelow = stepsBelow === VOID ? 10 : stepsBelow;
    return $super === VOID ? this.yo(band, staff, x0, x1, stepsAbove, stepsBelow) : $super.yo.call(this, band, staff, x0, x1, stepsAbove, stepsBelow);
  };
  var HeadCandidates_instance;
  function HeadCandidates_getInstance() {
    return HeadCandidates_instance;
  }
  function ClefReading(clef, clefRect, octaveShift, cursorX, candidates) {
    this.hp_1 = clef;
    this.ip_1 = clefRect;
    this.jp_1 = octaveShift;
    this.kp_1 = cursorX;
    this.lp_1 = candidates;
  }
  function StaffHeader(clef, clefRect, octaveShift, fifths, keyMatched, keyEmpty, keySigRects, timeSigRects, headerEndX) {
    this.mp_1 = clef;
    this.np_1 = clefRect;
    this.op_1 = octaveShift;
    this.pp_1 = fifths;
    this.qp_1 = keyMatched;
    this.rp_1 = keyEmpty;
    this.sp_1 = keySigRects;
    this.tp_1 = timeSigRects;
    this.up_1 = headerEndX;
  }
  function bothHalvesWide($this, img, c) {
    var mask = componentMask(img, c);
    var w = c.wi();
    var h = c.xi();
    return bothHalvesWide$extent(w, mask, 0, h / 2 | 0) >= w * 0.6 && bothHalvesWide$extent(w, mask, h / 2 | 0, h) >= w * 0.6;
  }
  function octaveMark($this, shapes, clefRect, clef, staff) {
    var sp = staff.nj();
    var below = (clefRect.ei_1 - staff.sk()) / sp;
    var above = (staff.rk() - clefRect.ci_1) / sp;
    var maxBelow = clef.equals(Clef_TREBLE_getInstance()) ? 1.8 : 0.6;
    var maxAbove = clef.equals(Clef_TREBLE_getInstance()) ? 2.4 : 2.0;
    if (below > maxBelow)
      return -1;
    if (above > maxAbove)
      return 1;
    var cx = (clefRect.bi_1 + clefRect.di_1 | 0) / 2.0;
    var _iterator__ex2g4s = shapes.j();
    $l$loop_1: while (_iterator__ex2g4s.k()) {
      var r = _iterator__ex2g4s.l();
      var containsArg = r.wi() / sp;
      if (!(0.45 <= containsArg ? containsArg <= 1.9 : false))
        continue $l$loop_1;
      var containsArg_0 = r.xi() / sp;
      if (!(0.55 <= containsArg_0 ? containsArg_0 <= 2.1 : false))
        continue $l$loop_1;
      // Inline function 'kotlin.math.abs' call
      var x = (r.bi_1 + r.di_1 | 0) / 2.0 - cx;
      if (Math.abs(x) > 1.6 * sp)
        continue $l$loop_1;
      if (r.ci_1 >= staff.sk() + sp * 0.35 && r.ei_1 <= staff.sk() + sp * 3.0)
        return -1;
      if (r.ei_1 <= staff.rk() - 0.35 * sp && r.ci_1 >= staff.rk() - 3.0 * sp)
        return 1;
    }
    return 0;
  }
  function sam$kotlin_Comparator$0_3(function_0) {
    this.vp_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_3).cd = function (a, b) {
    return this.vp_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_3).compare = function (a, b) {
    return this.cd(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_3).h2 = function () {
    return this.vp_1;
  };
  protoOf(sam$kotlin_Comparator$0_3).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.h2(), other.h2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_3).hashCode = function () {
    return hashCode(this.h2());
  };
  function bothHalvesWide$extent(w, mask, r0, r1) {
    var lo = w;
    var hi = -1;
    var inductionVariable = r0;
    if (inductionVariable < r1)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < w)
          do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (!(mask[imul(y, w) + x | 0] === 0)) {
              if (x < lo)
                lo = x;
              if (x > hi)
                hi = x;
            }
          }
           while (inductionVariable_0 < w);
      }
       while (inductionVariable < r1);
    return (hi - lo | 0) + 1 | 0;
  }
  function HeaderReader$readClef$lambda($noLines) {
    return function (it) {
      return !($noLines.ej_1[it] === 0);
    };
  }
  function HeaderReader$readClef$lambda_0(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = a.ni_1;
    var tmp$ret$1 = b.ni_1;
    return compareValues(tmp, tmp$ret$1);
  }
  function HeaderReader() {
  }
  protoOf(HeaderReader).wp = function (noLines, staff, visited, labeler) {
    var sp = staff.nj();
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = staff.ij_1 - sp * 0.5;
    var tmp = roundToInt(this_0);
    var tmp_0 = staff.lj_1;
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = staff.ij_1 + 18.0 * sp;
    var tmp$ret$1 = roundToInt(this_1);
    var region = new IntRect(tmp, tmp_0, tmp$ret$1, staff.mj_1);
    clearRegion(visited, noLines.cj_1, noLines.dj_1, region);
    var all = labeler.rj(region, visited, true, VOID, HeaderReader$readClef$lambda(noLines));
    clearRegion(visited, noLines.cj_1, noLines.dj_1, region);
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = all.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      if (element.ri_1 >= sp * sp * 0.05 && element.ni_1 >= staff.ij_1 - 0.25 * sp) {
        destination.e(element);
      }
    }
    var comps = toMutableList(destination);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(comps, 10));
    var _iterator__ex2g4s_0 = comps.j();
    while (_iterator__ex2g4s_0.k()) {
      var item = _iterator__ex2g4s_0.l();
      var tmp$ret$5 = item.sj();
      destination_0.e(tmp$ret$5);
    }
    var shapes = destination_0;
    this.xp(comps, sp);
    // Inline function 'kotlin.collections.sortBy' call
    if (comps.m() > 1) {
      // Inline function 'kotlin.comparisons.compareBy' call
      var tmp_1 = HeaderReader$readClef$lambda_0;
      var tmp$ret$8 = new sam$kotlin_Comparator$0_3(tmp_1);
      sortWith(comps, tmp$ret$8);
    }
    var clef = null;
    var clefRect = null;
    var _iterator__ex2g4s_1 = comps.j();
    $l$loop_1: while (_iterator__ex2g4s_1.k()) {
      var c = _iterator__ex2g4s_1.l();
      if (c.ni_1 > staff.ij_1 + 4.0 * sp)
        break $l$loop_1;
      var hSp = c.xi() / sp;
      var wSp = c.wi() / sp;
      if ((5.5 <= hSp ? hSp <= 9.5 : false) && (1.5 <= wSp ? wSp <= 4.5 : false) && c.oi_1 < staff.rk() - 1.0 * sp && c.qi_1 > staff.sk() + sp * 0.5) {
        clef = Clef_TREBLE_getInstance();
        clefRect = c.sj();
        break $l$loop_1;
      }
      var tmp_2;
      var tmp_3;
      if ((2.4 <= hSp ? hSp <= 4.6 : false) && (1.2 <= wSp ? wSp <= 3.5 : false)) {
        // Inline function 'kotlin.math.abs' call
        var x = c.oi_1 - staff.rk();
        tmp_3 = Math.abs(x) < sp * 0.8;
      } else {
        tmp_3 = false;
      }
      if (tmp_3) {
        tmp_2 = c.qi_1 < staff.sk() + sp * 0.8;
      } else {
        tmp_2 = false;
      }
      if (tmp_2) {
        clef = Clef_BASS_getInstance();
        clefRect = c.sj();
        break $l$loop_1;
      }
    }
    var octave = !(clefRect == null) && !(clef == null) ? octaveMark(this, shapes, clefRect, clef, staff) : 0;
    var tmp0_safe_receiver = clefRect;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.di_1;
    var cursor = tmp1_elvis_lhs == null ? staff.ij_1 : tmp1_elvis_lhs;
    if (equals(clef, Clef_BASS_getInstance())) {
      var _iterator__ex2g4s_2 = comps.j();
      while (_iterator__ex2g4s_2.k()) {
        var c_0 = _iterator__ex2g4s_2.l();
        if (c_0.ni_1 > (cursor - 2 | 0) && c_0.ni_1 < cursor + sp * 1.5 && c_0.xi() < sp * 0.8 && c_0.wi() < sp * 0.8) {
          var tmp10 = cursor;
          // Inline function 'kotlin.math.max' call
          var b = c_0.pi_1;
          cursor = Math.max(tmp10, b);
        }
      }
    }
    return new ClefReading(clef, clefRect, octave, cursor, comps);
  };
  protoOf(HeaderReader).xp = function (comps, sp) {
    var merged = true;
    while (merged) {
      merged = false;
      var inductionVariable = 0;
      var last = comps.m();
      if (inductionVariable < last)
        loop: do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var inductionVariable_0 = i + 1 | 0;
          var last_0 = comps.m();
          if (inductionVariable_0 < last_0)
            $l$loop_2: do {
              var j = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var a = comps.n(i);
              var b = comps.n(j);
              if (!a.sj().tj(b.sj(), 3))
                continue $l$loop_2;
              var tmp0 = a.pi_1;
              // Inline function 'kotlin.math.min' call
              var b_0 = b.pi_1;
              var tmp = Math.min(tmp0, b_0);
              var tmp2 = a.ni_1;
              // Inline function 'kotlin.math.max' call
              var b_1 = b.ni_1;
              var overlapX = (tmp - Math.max(tmp2, b_1) | 0) + 1 | 0;
              if (overlapX < 0)
                continue $l$loop_2;
              var tmp_0;
              var tmp4 = a.xi();
              // Inline function 'kotlin.math.min' call
              var b_2 = b.xi();
              if (Math.min(tmp4, b_2) <= 1.6 * sp) {
                tmp_0 = true;
              } else {
                var tmp6 = a.ri_1;
                // Inline function 'kotlin.math.min' call
                var b_3 = b.ri_1;
                var tmp$ret$3 = Math.min(tmp6, b_3);
                var tmp_1 = imul(tmp$ret$3, 3);
                var tmp8 = a.ri_1;
                // Inline function 'kotlin.math.max' call
                var b_4 = b.ri_1;
                tmp_0 = tmp_1 <= Math.max(tmp8, b_4);
              }
              var minor = tmp_0;
              var tmp_2;
              if (!minor) {
                var tmp_3 = overlapX;
                var tmp10 = a.wi();
                // Inline function 'kotlin.math.min' call
                var b_5 = b.wi();
                tmp_2 = tmp_3 < Math.min(tmp10, b_5) * 0.5;
              } else {
                tmp_2 = false;
              }
              if (tmp_2)
                continue $l$loop_2;
              var u = a.sj().uj(b.sj());
              if (u.wi() > sp * 4.5 || u.xi() > sp * 9.5)
                continue $l$loop_2;
              a.vj(b);
              comps.k3(j);
              merged = true;
              break loop;
            }
             while (inductionVariable_0 < last_0);
        }
         while (inductionVariable < last);
    }
    var glued = true;
    while (glued) {
      glued = false;
      var _iterator__ex2g4s = comps.j();
      loop_0: while (_iterator__ex2g4s.k()) {
        var a_0 = _iterator__ex2g4s.l();
        if (a_0.xi() > sp * 1.4 || a_0.wi() < sp * 0.25 || a_0.wi() > sp * 1.2)
          continue loop_0;
        var _iterator__ex2g4s_0 = comps.j();
        $l$loop_5: while (_iterator__ex2g4s_0.k()) {
          var b_6 = _iterator__ex2g4s_0.l();
          if (b_6 === a_0 || b_6.xi() < sp * 1.4 || b_6.wi() > 0.4 * sp)
            continue $l$loop_5;
          if (b_6.pi_1 >= a_0.ni_1 || (a_0.ni_1 - b_6.pi_1 | 0) > 0.45 * sp)
            continue $l$loop_5;
          if (a_0.oi_1 < (b_6.oi_1 - 2 | 0) || a_0.qi_1 > (b_6.qi_1 + 2 | 0))
            continue $l$loop_5;
          b_6.vj(a_0);
          comps.d3(a_0);
          glued = true;
          break loop_0;
        }
      }
    }
  };
  protoOf(HeaderReader).yp = function (noLines, staff, reading, clef) {
    var sp = staff.nj();
    var key = KeySignature_getInstance().cq(noLines, staff, clef, reading.kp_1, reading.lp_1);
    var tmp0 = reading.kp_1;
    // Inline function 'kotlin.math.max' call
    var b = key.hq_1;
    var start = Math.max(tmp0, b);
    var timeRects = ArrayList_init_$Create$();
    var _iterator__ex2g4s = reading.lp_1.j();
    $l$loop_2: while (_iterator__ex2g4s.k()) {
      var c = _iterator__ex2g4s.l();
      if (c.ni_1 <= (start - 2 | 0))
        continue $l$loop_2;
      var tmp = c.ni_1;
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlin.collections.maxOfOrNull' call
        var iterator = timeRects.j();
        if (!iterator.k()) {
          tmp$ret$1 = null;
          break $l$block;
        }
        var maxValue = iterator.l().di_1;
        while (iterator.k()) {
          var v = iterator.l().di_1;
          if (compareTo(maxValue, v) < 0) {
            maxValue = v;
          }
        }
        tmp$ret$1 = maxValue;
      }
      var tmp0_elvis_lhs = tmp$ret$1;
      // Inline function 'kotlin.math.max' call
      var b_0 = tmp0_elvis_lhs == null ? start : tmp0_elvis_lhs;
      if ((tmp - Math.max(start, b_0) | 0) > 2.2 * sp)
        break $l$loop_2;
      var hSp = c.xi() / sp;
      var wSp = c.wi() / sp;
      var cy = (c.oi_1 + c.qi_1 | 0) / 2.0;
      var tmp_0;
      var tmp_1;
      if ((3.2 <= hSp ? hSp <= 4.6 : false) && (0.7 <= wSp ? wSp <= 2.6 : false)) {
        // Inline function 'kotlin.math.abs' call
        var x = cy - staff.jq();
        tmp_1 = Math.abs(x) < 0.8 * sp;
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp_0 = bothHalvesWide(this, noLines, c);
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        timeRects.e(c.sj());
        continue $l$loop_2;
      }
      if (!(1.4 <= hSp ? hSp <= 2.6 : false) || !(0.7 <= wSp ? wSp <= 2.6 : false))
        continue $l$loop_2;
      // Inline function 'kotlin.math.abs' call
      var x_0 = cy - staff.hj_1[1];
      var upper = Math.abs(x_0) < sp * 0.7;
      // Inline function 'kotlin.math.abs' call
      var x_1 = cy - staff.hj_1[3];
      var lower = Math.abs(x_1) < sp * 0.7;
      // Inline function 'kotlin.math.abs' call
      var x_2 = cy - staff.jq();
      var centred = Math.abs(x_2) < 0.7 * sp;
      if (upper || lower || centred) {
        timeRects.e(c.sj());
      }
    }
    var tmp_2;
    if (timeRects.o()) {
      tmp_2 = start;
    } else {
      // Inline function 'kotlin.collections.maxOf' call
      var iterator_0 = timeRects.j();
      if (!iterator_0.k())
        throw NoSuchElementException_init_$Create$();
      var maxValue_0 = iterator_0.l().di_1;
      while (iterator_0.k()) {
        var v_0 = iterator_0.l().di_1;
        if (compareTo(maxValue_0, v_0) < 0) {
          maxValue_0 = v_0;
        }
      }
      // Inline function 'kotlin.math.max' call
      var b_1 = maxValue_0;
      tmp_2 = Math.max(start, b_1);
    }
    var end = tmp_2;
    var tmp_3 = plus(key.gq_1, key.eq_1);
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = 0.3 * sp;
    var tmp$ret$13 = roundToInt(this_0);
    return new StaffHeader(reading.hp_1, reading.ip_1, reading.jp_1, key.dq_1, key.fq_1, key.iq_1, tmp_3, timeRects, end + tmp$ret$13 | 0);
  };
  var HeaderReader_instance;
  function HeaderReader_getInstance() {
    return HeaderReader_instance;
  }
  function HitTester() {
  }
  protoOf(HitTester).kq = function (analysis, x, y, radiusPx) {
    if (analysis.il_1.o())
      return null;
    var tmp0 = analysis.hl_1;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        if (y >= element.rk() - element.xl_1 * 1.5 && y <= element.sk() + element.xl_1 * 1.5) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp0_safe_receiver = tmp$ret$1;
    var preferredStaff = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.nl_1;
    var best = null;
    var bestScore = 3.4028235E38;
    var bestPreferred = false;
    var _iterator__ex2g4s_0 = analysis.il_1.j();
    $l$loop: while (_iterator__ex2g4s_0.k()) {
      var n = _iterator__ex2g4s_0.l();
      var b = n.tq_1;
      var dx = x < b.yq_1 ? b.yq_1 - x : x > b.ar_1 ? x - b.ar_1 : 0.0;
      var dy = y < b.zq_1 ? b.zq_1 - y : y > b.br_1 ? y - b.br_1 : 0.0;
      if (dx > radiusPx || dy > radiusPx)
        continue $l$loop;
      var cdx = x - b.cr();
      var cdy = (y - b.dr()) * 1.35;
      // Inline function 'kotlin.math.sqrt' call
      var x_0 = cdx * cdx + cdy * cdy;
      var score = Math.sqrt(x_0);
      var preferred = !(preferredStaff == null) && n.nq_1 === preferredStaff;
      var better = preferred && !bestPreferred ? true : !preferred && bestPreferred ? false : score < bestScore;
      if (better) {
        best = n;
        bestScore = score;
        bestPreferred = preferred;
      }
    }
    return best;
  };
  var HitTester_instance;
  function HitTester_getInstance() {
    return HitTester_instance;
  }
  function at($this, x, y) {
    var fx = coerceIn_0(x, 0.0, $this.bp_1);
    var fy = coerceIn_0(y - $this.zo_1, 0.0, $this.cp_1);
    // Inline function 'kotlin.math.floor' call
    var tmp$ret$0 = Math.floor(fx);
    var tmp1 = numberToInt(tmp$ret$0);
    // Inline function 'kotlin.math.min' call
    var b = $this.bp_1 - 1 | 0;
    var ix = Math.min(tmp1, b);
    // Inline function 'kotlin.math.floor' call
    var tmp$ret$2 = Math.floor(fy);
    var tmp4 = numberToInt(tmp$ret$2);
    // Inline function 'kotlin.math.min' call
    var b_0 = $this.cp_1 - 1 | 0;
    var iy = Math.min(tmp4, b_0);
    var tx = fx - ix;
    var ty = fy - iy;
    var s = $this.bp_1 + 1 | 0;
    var a = $this.dp_1[imul(iy, s) + ix | 0];
    var b_1 = $this.dp_1[(imul(iy, s) + ix | 0) + 1 | 0];
    var c = $this.dp_1[imul(iy + 1 | 0, s) + ix | 0];
    var d = $this.dp_1[(imul(iy + 1 | 0, s) + ix | 0) + 1 | 0];
    return (a * (1 - tx) + b_1 * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty;
  }
  function Band($outer, y0, y1) {
    this.ep_1 = $outer;
    this.zo_1 = y0;
    this.ap_1 = y1;
    this.bp_1 = this.ep_1.er_1.ln_1;
    this.cp_1 = (this.ap_1 - this.zo_1 | 0) + 1 | 0;
    this.dp_1 = new Int32Array(imul(this.cp_1 + 1 | 0, this.bp_1 + 1 | 0));
    var px = this.ep_1.er_1.nn_1;
    var inductionVariable = 0;
    var last = this.cp_1;
    if (inductionVariable < last)
      do {
        var r = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var run = 0;
        var src = imul(this.zo_1 + r | 0, this.bp_1);
        var dst = imul(r + 1 | 0, this.bp_1 + 1 | 0);
        var up = imul(r, this.bp_1 + 1 | 0);
        var inductionVariable_0 = 0;
        var last_0 = this.bp_1;
        if (inductionVariable_0 < last_0)
          do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            run = run + this.ep_1.fr_1[px[src + x | 0] & 255] | 0;
            this.dp_1[(dst + x | 0) + 1 | 0] = this.dp_1[(up + x | 0) + 1 | 0] + run | 0;
          }
           while (inductionVariable_0 < last_0);
      }
       while (inductionVariable < last);
  }
  protoOf(Band).fp = function (x0, y0, x1, y1) {
    var area = (x1 - x0) * (y1 - y0);
    if (area <= 0.0)
      return 0.0;
    return (at(this, x1, y1) - at(this, x0, y1) - at(this, x1, y0) + at(this, x0, y0)) / (area * 255.0);
  };
  protoOf(Band).gr = function (cx, cy, sp, res, pw, ph, out, offset) {
    var step = sp / res;
    // Inline function 'kotlin.math.max' call
    var half = Math.max(step, 1.0) / 2.0;
    var o = offset;
    var inductionVariable = 0;
    if (inductionVariable < ph)
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var y = cy + (j - (ph - 1 | 0) / 2.0) * step;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < pw)
          do {
            var i = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var x = cx + (i - (pw - 1 | 0) / 2.0) * step;
            var _unary__edvuaz = o;
            o = _unary__edvuaz + 1 | 0;
            out[_unary__edvuaz] = this.fp(x - half, y - half, x + half, y + half);
          }
           while (inductionVariable_0 < pw);
      }
       while (inductionVariable < ph);
  };
  function InkField(image) {
    this.er_1 = image;
    this.fr_1 = new Int32Array(256);
    var hist = new Int32Array(256);
    var px = this.er_1.nn_1;
    var i = 0;
    while (i < px.length) {
      var _index_0__fvwizt = px[i] & 255;
      hist[_index_0__fvwizt] = hist[_index_0__fvwizt] + 1 | 0;
      i = i + 7 | 0;
    }
    var total = sum(hist);
    var acc = 0;
    var paper = 255;
    var ink = 0;
    var inkFound = false;
    var inductionVariable = 0;
    if (inductionVariable < 256)
      $l$loop: do {
        var g = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        acc = acc + hist[g] | 0;
        if (!inkFound && acc >= total * 0.005) {
          ink = g;
          inkFound = true;
        }
        if (acc >= total * 0.5) {
          paper = g;
          break $l$loop;
        }
      }
       while (inductionVariable < 256);
    // Inline function 'kotlin.math.max' call
    var b = paper - ink | 0;
    var range = Math.max(8, b);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 256)
      do {
        var g_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        // Inline function 'kotlin.math.roundToInt' call
        var this_0 = (paper - g_0 | 0) / range * 255.0;
        var tmp$ret$1 = roundToInt(this_0);
        this.fr_1[g_0] = coerceIn(tmp$ret$1, 0, 255);
      }
       while (inductionVariable_0 < 256);
  }
  protoOf(InkField).hr = function (y0, y1) {
    return new Band(this, coerceIn(y0, 0, this.er_1.mn_1 - 1 | 0), coerceIn(y1, 0, this.er_1.mn_1 - 1 | 0));
  };
  function Change(fromX, fifths, rects) {
    this.ir_1 = fromX;
    this.jr_1 = fifths;
    this.kr_1 = rects;
  }
  function readAt($this, noLines, staff, clef, barlineX, visited, labeler) {
    var sp = staff.nj();
    var w = noLines.cj_1;
    var h = noLines.dj_1;
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = barlineX + 0.15 * sp;
    var tmp$ret$0 = roundToInt(this_0);
    var x0 = coerceIn(tmp$ret$0, 0, w - 1 | 0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = barlineX + 9.0 * sp;
    var tmp$ret$1 = roundToInt(this_1);
    var x1 = coerceIn(tmp$ret$1, 0, w - 1 | 0);
    if ((x1 - x0 | 0) < sp)
      return null;
    var region = new IntRect(x0, coerceIn(staff.lj_1, 0, h - 1 | 0), x1, coerceIn(staff.mj_1, 0, h - 1 | 0));
    clear($this, visited, w, h, region);
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = labeler.rj(region, visited, true, VOID, KeyChangeDetector$readAt$lambda(noLines));
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      if (element.ri_1 >= 0.04 * sp * sp) {
        destination.e(element);
      }
    }
    var pieces = toMutableList(destination);
    HeaderReader_instance.xp(pieces, sp);
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = pieces.j();
    while (_iterator__ex2g4s_0.k()) {
      var element_0 = _iterator__ex2g4s_0.l();
      if (!(element_0.wi() <= 0.3 * sp && element_0.xi() >= 2.5 * sp)) {
        destination_0.e(element_0);
      }
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_1 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_1 = destination_0.j();
    while (_iterator__ex2g4s_1.k()) {
      var element_1 = _iterator__ex2g4s_1.l();
      if (!(element_1.wi() < 0.7 * sp && element_1.xi() < 0.7 * sp)) {
        destination_1.e(element_1);
      }
    }
    // Inline function 'kotlin.collections.sortedBy' call
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp = KeyChangeDetector$readAt$lambda_0;
    var tmp$ret$11 = new sam$kotlin_Comparator$0_5(tmp);
    var comps = sortedWith(destination_1, tmp$ret$11);
    clear($this, visited, w, h, region);
    if (comps.o())
      return null;
    var reading = KeySignature_getInstance().cq(noLines, staff, clef, x0, comps);
    if (!reading.fq_1)
      return null;
    if ((reading.eq_1.m() + reading.gq_1.m() | 0) < 2)
      return null;
    var tmp11 = plus(reading.gq_1, reading.eq_1);
    var tmp$ret$13;
    $l$block: {
      // Inline function 'kotlin.collections.minOfOrNull' call
      var iterator = tmp11.j();
      if (!iterator.k()) {
        tmp$ret$13 = null;
        break $l$block;
      }
      var minValue = iterator.l().bi_1;
      while (iterator.k()) {
        var v = iterator.l().bi_1;
        if (compareTo(minValue, v) > 0) {
          minValue = v;
        }
      }
      tmp$ret$13 = minValue;
    }
    var tmp0_elvis_lhs = tmp$ret$13;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    var first = tmp_0;
    return first - barlineX > 2.5 * sp ? null : reading;
  }
  function clear($this, visited, w, h, r) {
    var y0 = coerceAtLeast(r.ci_1, 0);
    var y1 = coerceAtMost(r.ei_1, h - 1 | 0);
    var inductionVariable = y0;
    if (inductionVariable <= y1)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        fill(visited, 0, imul(y, w) + coerceAtLeast(r.bi_1, 0) | 0, (imul(y, w) + coerceAtMost(r.di_1, w - 1 | 0) | 0) + 1 | 0);
      }
       while (!(y === y1));
  }
  function sam$kotlin_Comparator$0_4(function_0) {
    this.lr_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_4).cd = function (a, b) {
    return this.lr_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_4).compare = function (a, b) {
    return this.cd(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_4).h2 = function () {
    return this.lr_1;
  };
  protoOf(sam$kotlin_Comparator$0_4).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.h2(), other.h2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_4).hashCode = function () {
    return hashCode(this.h2());
  };
  function sam$kotlin_Comparator$0_5(function_0) {
    this.mr_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_5).cd = function (a, b) {
    return this.mr_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_5).compare = function (a, b) {
    return this.cd(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_5).h2 = function () {
    return this.mr_1;
  };
  protoOf(sam$kotlin_Comparator$0_5).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.h2(), other.h2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_5).hashCode = function () {
    return hashCode(this.h2());
  };
  function KeyChangeDetector$detect$$inlined$groupingBy$1($this) {
    this.nr_1 = $this;
  }
  protoOf(KeyChangeDetector$detect$$inlined$groupingBy$1).z2 = function () {
    return this.nr_1.j();
  };
  protoOf(KeyChangeDetector$detect$$inlined$groupingBy$1).cn = function (element) {
    return element.hc_1.dq_1;
  };
  protoOf(KeyChangeDetector$detect$$inlined$groupingBy$1).a3 = function (element) {
    return this.cn((element == null ? true : !(element == null)) ? element : THROW_CCE());
  };
  function KeyChangeDetector$detect$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = a.ir_1;
    var tmp$ret$1 = b.ir_1;
    return compareValues(tmp, tmp$ret$1);
  }
  function KeyChangeDetector$readAt$lambda($noLines) {
    return function (it) {
      return !($noLines.ej_1[it] === 0);
    };
  }
  function KeyChangeDetector$readAt$lambda_0(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = a.ni_1;
    var tmp$ret$1 = b.ni_1;
    return compareValues(tmp, tmp$ret$1);
  }
  function KeyChangeDetector() {
  }
  protoOf(KeyChangeDetector).or = function (noLines, geometries, clefs, headerKeys, barlines, systems, visited, labeler) {
    // Inline function 'kotlin.collections.MutableList' call
    var size = geometries.m();
    var list = ArrayList_init_$Create$_0(size);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp$ret$0 = emptyList();
        list.e(tmp$ret$0);
      }
       while (inductionVariable < size);
    var result = list;
    var _iterator__ex2g4s = systems.j();
    $l$loop_0: while (_iterator__ex2g4s.k()) {
      var system = _iterator__ex2g4s.l();
      if (system.o())
        continue $l$loop_0;
      var bars = barlines.n(first(system));
      if (bars.o())
        continue $l$loop_0;
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(system, 10));
      var _iterator__ex2g4s_0 = system.j();
      while (_iterator__ex2g4s_0.k()) {
        var item = _iterator__ex2g4s_0.l();
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(bars, 10));
        var _iterator__ex2g4s_1 = bars.j();
        while (_iterator__ex2g4s_1.k()) {
          var item_0 = _iterator__ex2g4s_1.l();
          var tmp$ret$4 = readAt(KeyChangeDetector_instance, noLines, geometries.n(item), clefs.n(item), item_0, visited, labeler);
          destination_0.e(tmp$ret$4);
        }
        destination.e(destination_0);
      }
      var readings = destination;
      var byBar = HashMap_init_$Create$();
      var iterator = system.j();
      var index_0 = 0;
      while (iterator.k()) {
        var k = index_0;
        index_0 = index_0 + 1 | 0;
        var s = iterator.l();
        var iterator_0 = readings.n(k).j();
        var index_1 = 0;
        while (iterator_0.k()) {
          var b = index_1;
          index_1 = index_1 + 1 | 0;
          var r = iterator_0.l();
          if (!(r == null)) {
            // Inline function 'kotlin.collections.getOrPut' call
            var value = byBar.h1(b);
            var tmp;
            if (value == null) {
              var answer = ArrayList_init_$Create$();
              byBar.b3(b, answer);
              tmp = answer;
            } else {
              tmp = value;
            }
            tmp.e(to(s, r));
          }
        }
      }
      var current = HashMap_init_$Create$();
      var _iterator__ex2g4s_2 = system.j();
      while (_iterator__ex2g4s_2.k()) {
        var s_0 = _iterator__ex2g4s_2.l();
        // Inline function 'kotlin.collections.set' call
        var value_0 = headerKeys.n(s_0);
        current.b3(s_0, value_0);
      }
      var changes = HashMap_init_$Create$();
      var _iterator__ex2g4s_3 = sorted(byBar.i1()).j();
      $l$loop_3: while (_iterator__ex2g4s_3.k()) {
        var b_0 = _iterator__ex2g4s_3.l();
        var hits = getValue(byBar, b_0);
        // Inline function 'kotlin.collections.groupingBy' call
        var tmp$ret$13 = new KeyChangeDetector$detect$$inlined$groupingBy$1(hits);
        var tmp11 = eachCount(tmp$ret$13).k1();
        var tmp$ret$14;
        $l$block_0: {
          // Inline function 'kotlin.collections.maxByOrNull' call
          var iterator_1 = tmp11.j();
          if (!iterator_1.k()) {
            tmp$ret$14 = null;
            break $l$block_0;
          }
          var maxElem = iterator_1.l();
          if (!iterator_1.k()) {
            tmp$ret$14 = maxElem;
            break $l$block_0;
          }
          var maxValue = maxElem.e1();
          do {
            var e = iterator_1.l();
            var v = e.e1();
            if (compareTo(maxValue, v) < 0) {
              maxElem = e;
              maxValue = v;
            }
          }
           while (iterator_1.k());
          tmp$ret$14 = maxElem;
        }
        var tmp0_elvis_lhs = tmp$ret$14;
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          continue $l$loop_3;
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        var best = tmp_0;
        var tmp_1;
        if (system.m() >= 2) {
          // Inline function 'kotlin.math.max' call
          var b_1 = (system.m() + 1 | 0) / 2 | 0;
          tmp_1 = Math.max(2, b_1);
        } else {
          tmp_1 = 1;
        }
        var need = tmp_1;
        if (best.e1() < need)
          continue $l$loop_3;
        var tmp$ret$18;
        $l$block_2: {
          // Inline function 'kotlin.collections.all' call
          var tmp_2;
          if (isInterface(system, Collection)) {
            tmp_2 = system.o();
          } else {
            tmp_2 = false;
          }
          if (tmp_2) {
            tmp$ret$18 = true;
            break $l$block_2;
          }
          var _iterator__ex2g4s_4 = system.j();
          while (_iterator__ex2g4s_4.k()) {
            var element = _iterator__ex2g4s_4.l();
            if (!(current.h1(element) === best.d1())) {
              tmp$ret$18 = false;
              break $l$block_2;
            }
          }
          tmp$ret$18 = true;
        }
        if (tmp$ret$18)
          continue $l$loop_3;
        // Inline function 'kotlin.collections.minOf' call
        var iterator_2 = hits.j();
        if (!iterator_2.k())
          throw NoSuchElementException_init_$Create$();
        var tmp0 = iterator_2.l().hc_1.eq_1;
        var tmp$ret$20;
        $l$block_3: {
          // Inline function 'kotlin.collections.minOfOrNull' call
          var iterator_3 = tmp0.j();
          if (!iterator_3.k()) {
            tmp$ret$20 = null;
            break $l$block_3;
          }
          var minValue = iterator_3.l().bi_1;
          while (iterator_3.k()) {
            var v_0 = iterator_3.l().bi_1;
            if (compareTo(minValue, v_0) > 0) {
              minValue = v_0;
            }
          }
          tmp$ret$20 = minValue;
        }
        var tmp0_safe_receiver = tmp$ret$20;
        var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver;
        var minValue_0 = tmp1_elvis_lhs == null ? bars.n(b_0) : tmp1_elvis_lhs;
        while (iterator_2.k()) {
          var tmp0_0 = iterator_2.l().hc_1.eq_1;
          var tmp$ret$24;
          $l$block_4: {
            // Inline function 'kotlin.collections.minOfOrNull' call
            var iterator_4 = tmp0_0.j();
            if (!iterator_4.k()) {
              tmp$ret$24 = null;
              break $l$block_4;
            }
            var minValue_1 = iterator_4.l().bi_1;
            while (iterator_4.k()) {
              var v_1 = iterator_4.l().bi_1;
              if (compareTo(minValue_1, v_1) > 0) {
                minValue_1 = v_1;
              }
            }
            tmp$ret$24 = minValue_1;
          }
          var tmp0_safe_receiver_0 = tmp$ret$24;
          var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0;
          var v_2 = tmp1_elvis_lhs_0 == null ? bars.n(b_0) : tmp1_elvis_lhs_0;
          // Inline function 'kotlin.comparisons.minOf' call
          var a = minValue_0;
          minValue_0 = Math.min(a, v_2);
        }
        var fromX = minValue_0;
        var iterator_5 = system.j();
        var index_2 = 0;
        while (iterator_5.k()) {
          var k_0 = index_2;
          index_2 = index_2 + 1 | 0;
          var s_1 = iterator_5.l();
          // Inline function 'kotlin.collections.set' call
          var value_1 = best.d1();
          current.b3(s_1, value_1);
          var tmp1_safe_receiver = readings.n(k_0).n(b_0);
          var tmp_3;
          if (tmp1_safe_receiver == null) {
            tmp_3 = null;
          } else {
            // Inline function 'kotlin.takeIf' call
            var tmp_4;
            if (tmp1_safe_receiver.dq_1 === best.d1()) {
              tmp_4 = tmp1_safe_receiver;
            } else {
              tmp_4 = null;
            }
            tmp_3 = tmp_4;
          }
          var r_0 = tmp_3;
          var tmp3_elvis_lhs = r_0 == null ? null : r_0.gq_1;
          var tmp_5 = tmp3_elvis_lhs == null ? emptyList() : tmp3_elvis_lhs;
          var tmp5_elvis_lhs = r_0 == null ? null : r_0.eq_1;
          var rects = plus(tmp_5, tmp5_elvis_lhs == null ? emptyList() : tmp5_elvis_lhs);
          // Inline function 'kotlin.collections.getOrPut' call
          var value_2 = changes.h1(s_1);
          var tmp_6;
          if (value_2 == null) {
            var answer_0 = ArrayList_init_$Create$();
            changes.b3(s_1, answer_0);
            tmp_6 = answer_0;
          } else {
            tmp_6 = value_2;
          }
          tmp_6.e(new Change(fromX - 1.0, best.d1(), rects));
        }
      }
      // Inline function 'kotlin.collections.iterator' call
      var _iterator__ex2g4s_5 = changes.k1().j();
      while (_iterator__ex2g4s_5.k()) {
        var _destruct__k2r9zo = _iterator__ex2g4s_5.l();
        // Inline function 'kotlin.collections.component1' call
        var s_2 = _destruct__k2r9zo.d1();
        // Inline function 'kotlin.collections.component2' call
        var list_0 = _destruct__k2r9zo.e1();
        // Inline function 'kotlin.collections.sortedBy' call
        // Inline function 'kotlin.comparisons.compareBy' call
        var tmp_7 = KeyChangeDetector$detect$lambda;
        var tmp$ret$38 = new sam$kotlin_Comparator$0_4(tmp_7);
        var tmp$ret$39 = sortedWith(list_0, tmp$ret$38);
        result.c3(s_2, tmp$ret$39);
      }
    }
    return result;
  };
  protoOf(KeyChangeDetector).pr = function (changes, rect) {
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(changes, Collection)) {
        tmp = changes.o();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_2;
      }
      var _iterator__ex2g4s = changes.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        var tmp0 = element.kr_1;
        var tmp$ret$1;
        $l$block_1: {
          // Inline function 'kotlin.collections.any' call
          var tmp_0;
          if (isInterface(tmp0, Collection)) {
            tmp_0 = tmp0.o();
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$1 = false;
            break $l$block_1;
          }
          var _iterator__ex2g4s_0 = tmp0.j();
          while (_iterator__ex2g4s_0.k()) {
            var element_0 = _iterator__ex2g4s_0.l();
            if (abs(element_0.bi_1 - rect.bi_1 | 0) <= 2 && abs(element_0.ci_1 - rect.ci_1 | 0) <= 2) {
              tmp$ret$1 = true;
              break $l$block_1;
            }
          }
          tmp$ret$1 = false;
        }
        if (tmp$ret$1) {
          tmp$ret$0 = true;
          break $l$block_2;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  var KeyChangeDetector_instance;
  function KeyChangeDetector_getInstance() {
    return KeyChangeDetector_instance;
  }
  function Companion_0() {
  }
  protoOf(Companion_0).qr = function (endX) {
    return new Reading(0, emptyList(), false, emptyList(), endX, true);
  };
  var Companion_instance_0;
  function Companion_getInstance_0() {
    return Companion_instance_0;
  }
  function Glyph(component, kind, step) {
    this.rr_1 = component;
    this.sr_1 = kind;
    this.tr_1 = step;
  }
  protoOf(Glyph).sj = function () {
    return this.rr_1.sj();
  };
  function Reading(fifths, rects, matched, cancelRects, endX, empty) {
    empty = empty === VOID ? false : empty;
    this.dq_1 = fifths;
    this.eq_1 = rects;
    this.fq_1 = matched;
    this.gq_1 = cancelRects;
    this.hq_1 = endX;
    this.iq_1 = empty;
  }
  function majorityKind($this, body, n) {
    var sharps = 0;
    var flats = 0;
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        switch (body.n(i).sr_1.m1_1) {
          case 1:
            sharps = sharps + 1 | 0;
            break;
          case 2:
            flats = flats + 1 | 0;
            break;
          default:
            break;
        }
      }
       while (inductionVariable < n);
    return sharps > flats ? Accidental_SHARP_getInstance() : flats > sharps ? Accidental_FLAT_getInstance() : Accidental_NONE_getInstance();
  }
  function KeySignature() {
    KeySignature_instance = this;
    this.zp_1 = null;
    var tmp = this;
    var tmp_0 = Clef_TREBLE_getInstance();
    // Inline function 'kotlin.intArrayOf' call
    var tmp$ret$0 = new Int32Array([4, 1, 5, 2, -1, 3, 0]);
    var tmp_1 = to(tmp_0, tmp$ret$0);
    var tmp_2 = Clef_BASS_getInstance();
    // Inline function 'kotlin.intArrayOf' call
    var tmp$ret$1 = new Int32Array([2, -1, 3, 0, -3, 1, -2]);
    tmp.aq_1 = mapOf([tmp_1, to(tmp_2, tmp$ret$1)]);
    var tmp_3 = this;
    var tmp_4 = Clef_TREBLE_getInstance();
    // Inline function 'kotlin.intArrayOf' call
    var tmp$ret$2 = new Int32Array([0, 3, -1, 2, -2, 1, -3]);
    var tmp_5 = to(tmp_4, tmp$ret$2);
    var tmp_6 = Clef_BASS_getInstance();
    // Inline function 'kotlin.intArrayOf' call
    var tmp$ret$3 = new Int32Array([-2, 1, -3, 0, -4, -1, -5]);
    tmp_3.bq_1 = mapOf([tmp_5, to(tmp_6, tmp$ret$3)]);
  }
  protoOf(KeySignature).ur = function (clef) {
    return getValue(this.aq_1, clef);
  };
  protoOf(KeySignature).vr = function (clef) {
    return getValue(this.bq_1, clef);
  };
  protoOf(KeySignature).cq = function (noLines, staff, clef, startX, candidates) {
    var sp = staff.nj();
    var glyphs = ArrayList_init_$Create$();
    var pitches = ArrayList_init_$Create$();
    var cursor = startX;
    var first_0 = true;
    var sink = this.zp_1;
    var _iterator__ex2g4s = candidates.j();
    $l$loop_8: while (_iterator__ex2g4s.k()) {
      var c = _iterator__ex2g4s.l();
      if (c.pi_1 <= startX)
        continue $l$loop_8;
      var gap = c.ni_1 - cursor | 0;
      var where = '[' + c.ni_1 + ',' + c.oi_1 + ' ' + c.wi() + 'x' + c.xi() + ']';
      if (first_0) {
        if (gap > 3.0 * sp) {
          if (sink == null)
            null;
          else
            sink(staff.rk(), 'stop: first gap ' + gap + ' > 3sp at ' + where);
          break $l$loop_8;
        }
      } else if (gap > 2.2 * sp) {
        if (sink == null)
          null;
        else
          sink(staff.rk(), 'stop: gap ' + gap + ' at ' + where);
        break $l$loop_8;
      }
      var cy = (c.oi_1 + c.qi_1 | 0) / 2.0;
      if (cy < staff.rk() - sp * 3.5 || cy > staff.sk() + 3.5 * sp) {
        if (sink == null)
          null;
        else
          sink(staff.rk(), 'skip: off-staff ' + where);
        continue $l$loop_8;
      }
      var hSp = c.xi() / sp;
      var wSp = c.wi() / sp;
      // Inline function 'kotlin.math.abs' call
      var x = (c.oi_1 + c.qi_1 | 0) / 2.0 - staff.jq();
      var centred = Math.abs(x) < sp * 0.8;
      if (hSp > 3.2 && wSp > 0.8 && centred) {
        if (sink == null)
          null;
        else
          sink(staff.rk(), 'stop: time signature ' + where);
        break $l$loop_8;
      }
      var kind = AccidentalShape_instance.mk(noLines, c, sp, 4.0);
      if (kind == null) {
        if (sink == null)
          null;
        else
          sink(staff.rk(), 'stop: not an accidental ' + where);
        break $l$loop_8;
      }
      if (equals(kind, Accidental_DOUBLE_SHARP_getInstance()) || equals(kind, Accidental_DOUBLE_FLAT_getInstance())) {
        if (sink == null)
          null;
        else
          sink(staff.rk(), 'stop: double accidental');
        break $l$loop_8;
      }
      var step = AccidentalShape_instance.ok(noLines, c, staff, kind);
      // Inline function 'kotlin.math.abs' call
      if (Math.abs(step) > 5.5) {
        if (sink == null)
          null;
        else
          sink(staff.rk(), 'stop: step ' + step + " outside the signature's range");
        break $l$loop_8;
      }
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!glyphs.o()) {
        var pitch = c.ni_1 - last(glyphs).rr_1.ni_1 | 0;
        if (pitches.m() >= 2) {
          var median = sorted(pitches).n(pitches.m() / 2 | 0);
          if (pitch > median * 1.7) {
            if (sink == null)
              null;
            else
              sink(staff.rk(), 'stop: pitch ' + pitch + ' breaks group spacing ' + median);
            break $l$loop_8;
          }
        } else if (pitches.m() === 1 && pitch > pitches.n(0) * 2.0 && gap > 1.2 * sp) {
          if (sink == null)
            null;
          else
            sink(staff.rk(), 'stop: pitch ' + pitch + " far from the pair's " + pitches.n(0));
          break $l$loop_8;
        }
        pitches.e(pitch);
      }
      if (sink == null)
        null;
      else
        sink(staff.rk(), 'take ' + toString(kind) + ' step=' + fixed2(step) + ' at ' + where);
      // Inline function 'kotlin.math.roundToInt' call
      var tmp$ret$3 = roundToInt(step);
      glyphs.e(new Glyph(c, kind, tmp$ret$3));
      var tmp4 = cursor;
      // Inline function 'kotlin.math.max' call
      var b = c.pi_1;
      cursor = Math.max(tmp4, b);
      first_0 = false;
    }
    if (glyphs.o())
      return Companion_instance_0.qr(startX);
    // Inline function 'kotlin.collections.takeWhile' call
    var list = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = glyphs.j();
    $l$loop_9: while (_iterator__ex2g4s_0.k()) {
      var item = _iterator__ex2g4s_0.l();
      if (!item.sr_1.equals(Accidental_NATURAL_getInstance()))
        break $l$loop_9;
      list.e(item);
    }
    var cancels = list;
    var body = drop(glyphs, cancels.m());
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(cancels, 10));
    var _iterator__ex2g4s_1 = cancels.j();
    while (_iterator__ex2g4s_1.k()) {
      var item_0 = _iterator__ex2g4s_1.l();
      var tmp$ret$7 = item_0.sj();
      destination.e(tmp$ret$7);
    }
    var cancelRects = destination;
    if (body.o()) {
      var tmp = emptyList();
      // Inline function 'kotlin.collections.isNotEmpty' call
      var tmp$ret$10 = !cancels.o();
      return new Reading(0, tmp, tmp$ret$10, cancelRects, last(glyphs).sj().di_1);
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(body, 10));
    var _iterator__ex2g4s_2 = body.j();
    while (_iterator__ex2g4s_2.k()) {
      var item_1 = _iterator__ex2g4s_2.l();
      var tmp$ret$11 = item_1.tr_1;
      destination_0.e(tmp$ret$11);
    }
    var steps = destination_0;
    var sharps = this.ur(clef);
    var flats = this.vr(clef);
    // Inline function 'kotlin.math.min' call
    var b_0 = steps.m();
    var inductionVariable = Math.min(7, b_0);
    if (1 <= inductionVariable)
      do {
        var n = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        if (this.wr(steps, sharps, n) && !majorityKind(this, body, n).equals(Accidental_FLAT_getInstance())) {
          // Inline function 'kotlin.collections.map' call
          var this_0 = take(body, n);
          // Inline function 'kotlin.collections.mapTo' call
          var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
          var _iterator__ex2g4s_3 = this_0.j();
          while (_iterator__ex2g4s_3.k()) {
            var item_2 = _iterator__ex2g4s_3.l();
            var tmp$ret$15 = item_2.sj();
            destination_1.e(tmp$ret$15);
          }
          return new Reading(n, destination_1, true, cancelRects, body.n(n - 1 | 0).sj().di_1);
        }
        if (this.wr(steps, flats, n) && !majorityKind(this, body, n).equals(Accidental_SHARP_getInstance())) {
          var tmp_0 = -n | 0;
          // Inline function 'kotlin.collections.map' call
          var this_1 = take(body, n);
          // Inline function 'kotlin.collections.mapTo' call
          var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
          var _iterator__ex2g4s_4 = this_1.j();
          while (_iterator__ex2g4s_4.k()) {
            var item_3 = _iterator__ex2g4s_4.l();
            var tmp$ret$18 = item_3.sj();
            destination_2.e(tmp$ret$18);
          }
          return new Reading(tmp_0, destination_2, true, cancelRects, body.n(n - 1 | 0).sj().di_1);
        }
      }
       while (1 <= inductionVariable);
    var kind_0 = first(body).sr_1;
    // Inline function 'kotlin.collections.takeWhile' call
    var list_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_5 = body.j();
    $l$loop_10: while (_iterator__ex2g4s_5.k()) {
      var item_4 = _iterator__ex2g4s_5.l();
      if (!item_4.sr_1.equals(kind_0))
        break $l$loop_10;
      list_0.e(item_4);
    }
    var run = list_0;
    var fifths;
    switch (kind_0.m1_1) {
      case 1:
        fifths = run.m();
        break;
      case 2:
        fifths = -run.m() | 0;
        break;
      default:
        fifths = 0;
        break;
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(run, 10));
    var _iterator__ex2g4s_6 = run.j();
    while (_iterator__ex2g4s_6.k()) {
      var item_5 = _iterator__ex2g4s_6.l();
      var tmp$ret$23 = item_5.sj();
      destination_3.e(tmp$ret$23);
    }
    return new Reading(fifths, destination_3, false, cancelRects, last(run).sj().di_1);
  };
  protoOf(KeySignature).wr = function (steps, pattern, n) {
    if (n > steps.m() || n > pattern.length)
      return false;
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(steps.n(i) === pattern[i]))
          return false;
      }
       while (inductionVariable < n);
    return true;
  };
  var KeySignature_instance;
  function KeySignature_getInstance() {
    if (KeySignature_instance == null)
      new KeySignature();
    return KeySignature_instance;
  }
  function _get_$cachedSerializer__te6jhj($this) {
    return $this.xr_1.e1();
  }
  function Clef$Companion$_anonymous__4vieuz() {
    return createSimpleEnumSerializer('au.com.cullenmedia.pitchwhat.omr.Clef', values());
  }
  var Clef_TREBLE_instance;
  var Clef_BASS_instance;
  function values() {
    return [Clef_TREBLE_getInstance(), Clef_BASS_getInstance()];
  }
  function Companion_1() {
    Companion_instance_1 = this;
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp.xr_1 = lazy(tmp_0, Clef$Companion$_anonymous__4vieuz);
  }
  protoOf(Companion_1).yr = function () {
    return _get_$cachedSerializer__te6jhj(this);
  };
  var Companion_instance_1;
  function Companion_getInstance_1() {
    Clef_initEntries();
    if (Companion_instance_1 == null)
      new Companion_1();
    return Companion_instance_1;
  }
  var Clef_entriesInitialized;
  function Clef_initEntries() {
    if (Clef_entriesInitialized)
      return Unit_instance;
    Clef_entriesInitialized = true;
    Clef_TREBLE_instance = new Clef('TREBLE', 0);
    Clef_BASS_instance = new Clef('BASS', 1);
    Companion_getInstance_1();
  }
  function Clef(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function _get_$cachedSerializer__te6jhj_0($this) {
    return $this.zr_1.e1();
  }
  function Accidental$Companion$_anonymous__9nvslx() {
    return createSimpleEnumSerializer('au.com.cullenmedia.pitchwhat.omr.Accidental', values_0());
  }
  var Accidental_NONE_instance;
  var Accidental_SHARP_instance;
  var Accidental_FLAT_instance;
  var Accidental_NATURAL_instance;
  var Accidental_DOUBLE_SHARP_instance;
  var Accidental_DOUBLE_FLAT_instance;
  function values_0() {
    return [Accidental_NONE_getInstance(), Accidental_SHARP_getInstance(), Accidental_FLAT_getInstance(), Accidental_NATURAL_getInstance(), Accidental_DOUBLE_SHARP_getInstance(), Accidental_DOUBLE_FLAT_getInstance()];
  }
  function Companion_2() {
    Companion_instance_2 = this;
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp.zr_1 = lazy(tmp_0, Accidental$Companion$_anonymous__9nvslx);
  }
  protoOf(Companion_2).yr = function () {
    return _get_$cachedSerializer__te6jhj_0(this);
  };
  var Companion_instance_2;
  function Companion_getInstance_2() {
    Accidental_initEntries();
    if (Companion_instance_2 == null)
      new Companion_2();
    return Companion_instance_2;
  }
  var Accidental_entriesInitialized;
  function Accidental_initEntries() {
    if (Accidental_entriesInitialized)
      return Unit_instance;
    Accidental_entriesInitialized = true;
    Accidental_NONE_instance = new Accidental('NONE', 0);
    Accidental_SHARP_instance = new Accidental('SHARP', 1);
    Accidental_FLAT_instance = new Accidental('FLAT', 2);
    Accidental_NATURAL_instance = new Accidental('NATURAL', 3);
    Accidental_DOUBLE_SHARP_instance = new Accidental('DOUBLE_SHARP', 4);
    Accidental_DOUBLE_FLAT_instance = new Accidental('DOUBLE_FLAT', 5);
    Companion_getInstance_2();
  }
  function Accidental(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function _get_$cachedSerializer__te6jhj_1($this) {
    return $this.as_1.e1();
  }
  function NoteheadKind$Companion$_anonymous__f8lqpj() {
    return createSimpleEnumSerializer('au.com.cullenmedia.pitchwhat.omr.NoteheadKind', values_1());
  }
  var NoteheadKind_FILLED_instance;
  var NoteheadKind_HOLLOW_instance;
  function values_1() {
    return [NoteheadKind_FILLED_getInstance(), NoteheadKind_HOLLOW_getInstance()];
  }
  function Companion_3() {
    Companion_instance_3 = this;
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    tmp.as_1 = lazy(tmp_0, NoteheadKind$Companion$_anonymous__f8lqpj);
  }
  protoOf(Companion_3).yr = function () {
    return _get_$cachedSerializer__te6jhj_1(this);
  };
  var Companion_instance_3;
  function Companion_getInstance_3() {
    NoteheadKind_initEntries();
    if (Companion_instance_3 == null)
      new Companion_3();
    return Companion_instance_3;
  }
  var NoteheadKind_entriesInitialized;
  function NoteheadKind_initEntries() {
    if (NoteheadKind_entriesInitialized)
      return Unit_instance;
    NoteheadKind_entriesInitialized = true;
    NoteheadKind_FILLED_instance = new NoteheadKind('FILLED', 0);
    NoteheadKind_HOLLOW_instance = new NoteheadKind('HOLLOW', 1);
    Companion_getInstance_3();
  }
  function NoteheadKind(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Companion_4() {
  }
  var Companion_instance_4;
  function Companion_getInstance_4() {
    return Companion_instance_4;
  }
  function $serializer() {
    $serializer_instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('au.com.cullenmedia.pitchwhat.omr.PxRect', this, 4);
    tmp0_serialDesc.sh('left', false);
    tmp0_serialDesc.sh('top', false);
    tmp0_serialDesc.sh('right', false);
    tmp0_serialDesc.sh('bottom', false);
    this.bs_1 = tmp0_serialDesc;
  }
  protoOf($serializer).lg = function () {
    return this.bs_1;
  };
  protoOf($serializer).th = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [FloatSerializer_getInstance(), FloatSerializer_getInstance(), FloatSerializer_getInstance(), FloatSerializer_getInstance()];
  };
  var $serializer_instance;
  function $serializer_getInstance() {
    if ($serializer_instance == null)
      new $serializer();
    return $serializer_instance;
  }
  function PxRect(left, top, right, bottom) {
    this.yq_1 = left;
    this.zq_1 = top;
    this.ar_1 = right;
    this.br_1 = bottom;
  }
  protoOf(PxRect).wi = function () {
    return this.ar_1 - this.yq_1;
  };
  protoOf(PxRect).xi = function () {
    return this.br_1 - this.zq_1;
  };
  protoOf(PxRect).cr = function () {
    return (this.yq_1 + this.ar_1) / 2.0;
  };
  protoOf(PxRect).dr = function () {
    return (this.zq_1 + this.br_1) / 2.0;
  };
  protoOf(PxRect).toString = function () {
    return 'PxRect(left=' + this.yq_1 + ', top=' + this.zq_1 + ', right=' + this.ar_1 + ', bottom=' + this.br_1 + ')';
  };
  protoOf(PxRect).hashCode = function () {
    var result = getNumberHashCode(this.yq_1);
    result = imul(result, 31) + getNumberHashCode(this.zq_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.ar_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.br_1) | 0;
    return result;
  };
  protoOf(PxRect).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PxRect))
      return false;
    var tmp0_other_with_cast = other instanceof PxRect ? other : THROW_CCE();
    if (!equals(this.yq_1, tmp0_other_with_cast.yq_1))
      return false;
    if (!equals(this.zq_1, tmp0_other_with_cast.zq_1))
      return false;
    if (!equals(this.ar_1, tmp0_other_with_cast.ar_1))
      return false;
    if (!equals(this.br_1, tmp0_other_with_cast.br_1))
      return false;
    return true;
  };
  function DetectedNote$Companion$$childSerializers$_anonymous__t8uh06() {
    return Companion_getInstance_1().yr();
  }
  function DetectedNote$Companion$$childSerializers$_anonymous__t8uh06_0() {
    return Companion_getInstance_2().yr();
  }
  function DetectedNote$Companion$$childSerializers$_anonymous__t8uh06_1() {
    return Companion_getInstance_3().yr();
  }
  function Companion_5() {
    Companion_instance_5 = this;
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    var tmp_1 = lazy(tmp_0, DetectedNote$Companion$$childSerializers$_anonymous__t8uh06);
    var tmp_2 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    var tmp_3 = lazy(tmp_2, DetectedNote$Companion$$childSerializers$_anonymous__t8uh06_0);
    var tmp_4 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.cs_1 = [null, null, null, tmp_1, null, null, null, tmp_3, null, lazy(tmp_4, DetectedNote$Companion$$childSerializers$_anonymous__t8uh06_1), null, null, null];
    this.ds_1 = 0;
    this.es_1 = 1;
    this.fs_1 = -1;
    this.gs_1 = 2;
  }
  var Companion_instance_5;
  function Companion_getInstance_5() {
    if (Companion_instance_5 == null)
      new Companion_5();
    return Companion_instance_5;
  }
  function $serializer_0() {
    $serializer_instance_0 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('au.com.cullenmedia.pitchwhat.omr.DetectedNote', this, 13);
    tmp0_serialDesc.sh('id', false);
    tmp0_serialDesc.sh('page', false);
    tmp0_serialDesc.sh('staffId', false);
    tmp0_serialDesc.sh('clef', false);
    tmp0_serialDesc.sh('midi', false);
    tmp0_serialDesc.sh('pitchName', false);
    tmp0_serialDesc.sh('octave', false);
    tmp0_serialDesc.sh('accidental', false);
    tmp0_serialDesc.sh('bboxPx', false);
    tmp0_serialDesc.sh('head', true);
    tmp0_serialDesc.sh('step', true);
    tmp0_serialDesc.sh('measure', true);
    tmp0_serialDesc.sh('stem', true);
    this.hs_1 = tmp0_serialDesc;
  }
  protoOf($serializer_0).lg = function () {
    return this.hs_1;
  };
  protoOf($serializer_0).th = function () {
    var tmp0_cached = Companion_getInstance_5().cs_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer_getInstance(), IntSerializer_getInstance(), IntSerializer_getInstance(), tmp0_cached[3].e1(), IntSerializer_getInstance(), StringSerializer_getInstance(), IntSerializer_getInstance(), tmp0_cached[7].e1(), $serializer_getInstance(), tmp0_cached[9].e1(), IntSerializer_getInstance(), IntSerializer_getInstance(), IntSerializer_getInstance()];
  };
  var $serializer_instance_0;
  function $serializer_getInstance_0() {
    if ($serializer_instance_0 == null)
      new $serializer_0();
    return $serializer_instance_0;
  }
  function DetectedNote(id, page, staffId, clef, midi, pitchName, octave, accidental, bboxPx, head, step, measure, stem) {
    Companion_getInstance_5();
    head = head === VOID ? NoteheadKind_FILLED_getInstance() : head;
    step = step === VOID ? 0 : step;
    measure = measure === VOID ? 0 : measure;
    stem = stem === VOID ? 0 : stem;
    this.lq_1 = id;
    this.mq_1 = page;
    this.nq_1 = staffId;
    this.oq_1 = clef;
    this.pq_1 = midi;
    this.qq_1 = pitchName;
    this.rq_1 = octave;
    this.sq_1 = accidental;
    this.tq_1 = bboxPx;
    this.uq_1 = head;
    this.vq_1 = step;
    this.wq_1 = measure;
    this.xq_1 = stem;
  }
  protoOf(DetectedNote).is = function (id, page, staffId, clef, midi, pitchName, octave, accidental, bboxPx, head, step, measure, stem) {
    return new DetectedNote(id, page, staffId, clef, midi, pitchName, octave, accidental, bboxPx, head, step, measure, stem);
  };
  protoOf(DetectedNote).js = function (id, page, staffId, clef, midi, pitchName, octave, accidental, bboxPx, head, step, measure, stem, $super) {
    id = id === VOID ? this.lq_1 : id;
    page = page === VOID ? this.mq_1 : page;
    staffId = staffId === VOID ? this.nq_1 : staffId;
    clef = clef === VOID ? this.oq_1 : clef;
    midi = midi === VOID ? this.pq_1 : midi;
    pitchName = pitchName === VOID ? this.qq_1 : pitchName;
    octave = octave === VOID ? this.rq_1 : octave;
    accidental = accidental === VOID ? this.sq_1 : accidental;
    bboxPx = bboxPx === VOID ? this.tq_1 : bboxPx;
    head = head === VOID ? this.uq_1 : head;
    step = step === VOID ? this.vq_1 : step;
    measure = measure === VOID ? this.wq_1 : measure;
    stem = stem === VOID ? this.xq_1 : stem;
    return $super === VOID ? this.is(id, page, staffId, clef, midi, pitchName, octave, accidental, bboxPx, head, step, measure, stem) : $super.is.call(this, id, page, staffId, clef, midi, pitchName, octave, accidental, bboxPx, head, step, measure, stem);
  };
  protoOf(DetectedNote).toString = function () {
    return 'DetectedNote(id=' + this.lq_1 + ', page=' + this.mq_1 + ', staffId=' + this.nq_1 + ', clef=' + this.oq_1.toString() + ', midi=' + this.pq_1 + ', pitchName=' + this.qq_1 + ', octave=' + this.rq_1 + ', accidental=' + this.sq_1.toString() + ', bboxPx=' + this.tq_1.toString() + ', head=' + this.uq_1.toString() + ', step=' + this.vq_1 + ', measure=' + this.wq_1 + ', stem=' + this.xq_1 + ')';
  };
  protoOf(DetectedNote).hashCode = function () {
    var result = getStringHashCode(this.lq_1);
    result = imul(result, 31) + this.mq_1 | 0;
    result = imul(result, 31) + this.nq_1 | 0;
    result = imul(result, 31) + this.oq_1.hashCode() | 0;
    result = imul(result, 31) + this.pq_1 | 0;
    result = imul(result, 31) + getStringHashCode(this.qq_1) | 0;
    result = imul(result, 31) + this.rq_1 | 0;
    result = imul(result, 31) + this.sq_1.hashCode() | 0;
    result = imul(result, 31) + this.tq_1.hashCode() | 0;
    result = imul(result, 31) + this.uq_1.hashCode() | 0;
    result = imul(result, 31) + this.vq_1 | 0;
    result = imul(result, 31) + this.wq_1 | 0;
    result = imul(result, 31) + this.xq_1 | 0;
    return result;
  };
  protoOf(DetectedNote).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof DetectedNote))
      return false;
    var tmp0_other_with_cast = other instanceof DetectedNote ? other : THROW_CCE();
    if (!(this.lq_1 === tmp0_other_with_cast.lq_1))
      return false;
    if (!(this.mq_1 === tmp0_other_with_cast.mq_1))
      return false;
    if (!(this.nq_1 === tmp0_other_with_cast.nq_1))
      return false;
    if (!this.oq_1.equals(tmp0_other_with_cast.oq_1))
      return false;
    if (!(this.pq_1 === tmp0_other_with_cast.pq_1))
      return false;
    if (!(this.qq_1 === tmp0_other_with_cast.qq_1))
      return false;
    if (!(this.rq_1 === tmp0_other_with_cast.rq_1))
      return false;
    if (!this.sq_1.equals(tmp0_other_with_cast.sq_1))
      return false;
    if (!this.tq_1.equals(tmp0_other_with_cast.tq_1))
      return false;
    if (!this.uq_1.equals(tmp0_other_with_cast.uq_1))
      return false;
    if (!(this.vq_1 === tmp0_other_with_cast.vq_1))
      return false;
    if (!(this.wq_1 === tmp0_other_with_cast.wq_1))
      return false;
    if (!(this.xq_1 === tmp0_other_with_cast.xq_1))
      return false;
    return true;
  };
  function DetectedStaff$Companion$$childSerializers$_anonymous__mh54pg() {
    return Companion_getInstance_1().yr();
  }
  function DetectedStaff$Companion$$childSerializers$_anonymous__mh54pg_0() {
    return new ArrayListSerializer(FloatSerializer_getInstance());
  }
  function DetectedStaff$Companion$$childSerializers$_anonymous__mh54pg_1() {
    return new ArrayListSerializer(FloatSerializer_getInstance());
  }
  function DetectedStaff$Companion$$childSerializers$_anonymous__mh54pg_2() {
    return new ArrayListSerializer($serializer_getInstance());
  }
  function DetectedStaff$Companion$$childSerializers$_anonymous__mh54pg_3() {
    return new ArrayListSerializer($serializer_getInstance());
  }
  function Companion_6() {
    Companion_instance_6 = this;
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    var tmp_1 = lazy(tmp_0, DetectedStaff$Companion$$childSerializers$_anonymous__mh54pg);
    var tmp_2 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    var tmp_3 = lazy(tmp_2, DetectedStaff$Companion$$childSerializers$_anonymous__mh54pg_0);
    var tmp_4 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    var tmp_5 = lazy(tmp_4, DetectedStaff$Companion$$childSerializers$_anonymous__mh54pg_1);
    var tmp_6 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    var tmp_7 = lazy(tmp_6, DetectedStaff$Companion$$childSerializers$_anonymous__mh54pg_2);
    var tmp_8 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.ks_1 = [null, null, null, tmp_1, null, null, null, tmp_3, null, null, null, null, tmp_5, null, tmp_7, lazy(tmp_8, DetectedStaff$Companion$$childSerializers$_anonymous__mh54pg_3), null];
  }
  var Companion_instance_6;
  function Companion_getInstance_6() {
    if (Companion_instance_6 == null)
      new Companion_6();
    return Companion_instance_6;
  }
  function $serializer_1() {
    $serializer_instance_1 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('au.com.cullenmedia.pitchwhat.omr.DetectedStaff', this, 17);
    tmp0_serialDesc.sh('id', false);
    tmp0_serialDesc.sh('system', false);
    tmp0_serialDesc.sh('positionInSystem', false);
    tmp0_serialDesc.sh('clef', false);
    tmp0_serialDesc.sh('clefDetected', false);
    tmp0_serialDesc.sh('octaveShift', true);
    tmp0_serialDesc.sh('fifths', false);
    tmp0_serialDesc.sh('lineYs', false);
    tmp0_serialDesc.sh('left', false);
    tmp0_serialDesc.sh('right', false);
    tmp0_serialDesc.sh('spacing', false);
    tmp0_serialDesc.sh('lineThickness', false);
    tmp0_serialDesc.sh('barlineXs', false);
    tmp0_serialDesc.sh('headerEndX', false);
    tmp0_serialDesc.sh('headerGlyphs', true);
    tmp0_serialDesc.sh('accidentalBoxes', true);
    tmp0_serialDesc.sh('keyVerified', true);
    this.ls_1 = tmp0_serialDesc;
  }
  protoOf($serializer_1).lg = function () {
    return this.ls_1;
  };
  protoOf($serializer_1).th = function () {
    var tmp0_cached = Companion_getInstance_6().ks_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [IntSerializer_getInstance(), IntSerializer_getInstance(), IntSerializer_getInstance(), tmp0_cached[3].e1(), BooleanSerializer_getInstance(), IntSerializer_getInstance(), IntSerializer_getInstance(), tmp0_cached[7].e1(), FloatSerializer_getInstance(), FloatSerializer_getInstance(), FloatSerializer_getInstance(), FloatSerializer_getInstance(), tmp0_cached[12].e1(), FloatSerializer_getInstance(), tmp0_cached[14].e1(), tmp0_cached[15].e1(), BooleanSerializer_getInstance()];
  };
  var $serializer_instance_1;
  function $serializer_getInstance_1() {
    if ($serializer_instance_1 == null)
      new $serializer_1();
    return $serializer_instance_1;
  }
  function DetectedStaff(id, system, positionInSystem, clef, clefDetected, octaveShift, fifths, lineYs, left, right, spacing, lineThickness, barlineXs, headerEndX, headerGlyphs, accidentalBoxes, keyVerified) {
    Companion_getInstance_6();
    octaveShift = octaveShift === VOID ? 0 : octaveShift;
    headerGlyphs = headerGlyphs === VOID ? emptyList() : headerGlyphs;
    accidentalBoxes = accidentalBoxes === VOID ? emptyList() : accidentalBoxes;
    keyVerified = keyVerified === VOID ? false : keyVerified;
    this.nl_1 = id;
    this.ol_1 = system;
    this.pl_1 = positionInSystem;
    this.ql_1 = clef;
    this.rl_1 = clefDetected;
    this.sl_1 = octaveShift;
    this.tl_1 = fifths;
    this.ul_1 = lineYs;
    this.vl_1 = left;
    this.wl_1 = right;
    this.xl_1 = spacing;
    this.yl_1 = lineThickness;
    this.zl_1 = barlineXs;
    this.am_1 = headerEndX;
    this.bm_1 = headerGlyphs;
    this.cm_1 = accidentalBoxes;
    this.dm_1 = keyVerified;
  }
  protoOf(DetectedStaff).rk = function () {
    return first(this.ul_1);
  };
  protoOf(DetectedStaff).sk = function () {
    return last(this.ul_1);
  };
  protoOf(DetectedStaff).jq = function () {
    return this.ul_1.n(2);
  };
  protoOf(DetectedStaff).ms = function (id, system, positionInSystem, clef, clefDetected, octaveShift, fifths, lineYs, left, right, spacing, lineThickness, barlineXs, headerEndX, headerGlyphs, accidentalBoxes, keyVerified) {
    return new DetectedStaff(id, system, positionInSystem, clef, clefDetected, octaveShift, fifths, lineYs, left, right, spacing, lineThickness, barlineXs, headerEndX, headerGlyphs, accidentalBoxes, keyVerified);
  };
  protoOf(DetectedStaff).ns = function (id, system, positionInSystem, clef, clefDetected, octaveShift, fifths, lineYs, left, right, spacing, lineThickness, barlineXs, headerEndX, headerGlyphs, accidentalBoxes, keyVerified, $super) {
    id = id === VOID ? this.nl_1 : id;
    system = system === VOID ? this.ol_1 : system;
    positionInSystem = positionInSystem === VOID ? this.pl_1 : positionInSystem;
    clef = clef === VOID ? this.ql_1 : clef;
    clefDetected = clefDetected === VOID ? this.rl_1 : clefDetected;
    octaveShift = octaveShift === VOID ? this.sl_1 : octaveShift;
    fifths = fifths === VOID ? this.tl_1 : fifths;
    lineYs = lineYs === VOID ? this.ul_1 : lineYs;
    left = left === VOID ? this.vl_1 : left;
    right = right === VOID ? this.wl_1 : right;
    spacing = spacing === VOID ? this.xl_1 : spacing;
    lineThickness = lineThickness === VOID ? this.yl_1 : lineThickness;
    barlineXs = barlineXs === VOID ? this.zl_1 : barlineXs;
    headerEndX = headerEndX === VOID ? this.am_1 : headerEndX;
    headerGlyphs = headerGlyphs === VOID ? this.bm_1 : headerGlyphs;
    accidentalBoxes = accidentalBoxes === VOID ? this.cm_1 : accidentalBoxes;
    keyVerified = keyVerified === VOID ? this.dm_1 : keyVerified;
    return $super === VOID ? this.ms(id, system, positionInSystem, clef, clefDetected, octaveShift, fifths, lineYs, left, right, spacing, lineThickness, barlineXs, headerEndX, headerGlyphs, accidentalBoxes, keyVerified) : $super.ms.call(this, id, system, positionInSystem, clef, clefDetected, octaveShift, fifths, lineYs, left, right, spacing, lineThickness, barlineXs, headerEndX, headerGlyphs, accidentalBoxes, keyVerified);
  };
  protoOf(DetectedStaff).toString = function () {
    return 'DetectedStaff(id=' + this.nl_1 + ', system=' + this.ol_1 + ', positionInSystem=' + this.pl_1 + ', clef=' + this.ql_1.toString() + ', clefDetected=' + this.rl_1 + ', octaveShift=' + this.sl_1 + ', fifths=' + this.tl_1 + ', lineYs=' + toString_0(this.ul_1) + ', left=' + this.vl_1 + ', right=' + this.wl_1 + ', spacing=' + this.xl_1 + ', lineThickness=' + this.yl_1 + ', barlineXs=' + toString_0(this.zl_1) + ', headerEndX=' + this.am_1 + ', headerGlyphs=' + toString_0(this.bm_1) + ', accidentalBoxes=' + toString_0(this.cm_1) + ', keyVerified=' + this.dm_1 + ')';
  };
  protoOf(DetectedStaff).hashCode = function () {
    var result = this.nl_1;
    result = imul(result, 31) + this.ol_1 | 0;
    result = imul(result, 31) + this.pl_1 | 0;
    result = imul(result, 31) + this.ql_1.hashCode() | 0;
    result = imul(result, 31) + getBooleanHashCode(this.rl_1) | 0;
    result = imul(result, 31) + this.sl_1 | 0;
    result = imul(result, 31) + this.tl_1 | 0;
    result = imul(result, 31) + hashCode(this.ul_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.vl_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.wl_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.xl_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.yl_1) | 0;
    result = imul(result, 31) + hashCode(this.zl_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.am_1) | 0;
    result = imul(result, 31) + hashCode(this.bm_1) | 0;
    result = imul(result, 31) + hashCode(this.cm_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.dm_1) | 0;
    return result;
  };
  protoOf(DetectedStaff).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof DetectedStaff))
      return false;
    var tmp0_other_with_cast = other instanceof DetectedStaff ? other : THROW_CCE();
    if (!(this.nl_1 === tmp0_other_with_cast.nl_1))
      return false;
    if (!(this.ol_1 === tmp0_other_with_cast.ol_1))
      return false;
    if (!(this.pl_1 === tmp0_other_with_cast.pl_1))
      return false;
    if (!this.ql_1.equals(tmp0_other_with_cast.ql_1))
      return false;
    if (!(this.rl_1 === tmp0_other_with_cast.rl_1))
      return false;
    if (!(this.sl_1 === tmp0_other_with_cast.sl_1))
      return false;
    if (!(this.tl_1 === tmp0_other_with_cast.tl_1))
      return false;
    if (!equals(this.ul_1, tmp0_other_with_cast.ul_1))
      return false;
    if (!equals(this.vl_1, tmp0_other_with_cast.vl_1))
      return false;
    if (!equals(this.wl_1, tmp0_other_with_cast.wl_1))
      return false;
    if (!equals(this.xl_1, tmp0_other_with_cast.xl_1))
      return false;
    if (!equals(this.yl_1, tmp0_other_with_cast.yl_1))
      return false;
    if (!equals(this.zl_1, tmp0_other_with_cast.zl_1))
      return false;
    if (!equals(this.am_1, tmp0_other_with_cast.am_1))
      return false;
    if (!equals(this.bm_1, tmp0_other_with_cast.bm_1))
      return false;
    if (!equals(this.cm_1, tmp0_other_with_cast.cm_1))
      return false;
    if (!(this.dm_1 === tmp0_other_with_cast.dm_1))
      return false;
    return true;
  };
  function PageAnalysis$Companion$$childSerializers$_anonymous__rm17rz() {
    return new ArrayListSerializer($serializer_getInstance_1());
  }
  function PageAnalysis$Companion$$childSerializers$_anonymous__rm17rz_0() {
    return new ArrayListSerializer($serializer_getInstance_0());
  }
  function PageAnalysis$Companion$$childSerializers$_anonymous__rm17rz_1() {
    return new ArrayListSerializer(StringSerializer_getInstance());
  }
  function Companion_7() {
    Companion_instance_7 = this;
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    var tmp_1 = lazy(tmp_0, PageAnalysis$Companion$$childSerializers$_anonymous__rm17rz);
    var tmp_2 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    var tmp_3 = lazy(tmp_2, PageAnalysis$Companion$$childSerializers$_anonymous__rm17rz_0);
    var tmp_4 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.os_1 = [null, null, null, null, tmp_1, tmp_3, null, lazy(tmp_4, PageAnalysis$Companion$$childSerializers$_anonymous__rm17rz_1), null, null];
  }
  var Companion_instance_7;
  function Companion_getInstance_7() {
    if (Companion_instance_7 == null)
      new Companion_7();
    return Companion_instance_7;
  }
  function PageAnalysis(page, widthPx, heightPx, engineVersion, staves, notes, confidence, warnings, elapsedMillis, skewSlope) {
    Companion_getInstance_7();
    warnings = warnings === VOID ? emptyList() : warnings;
    elapsedMillis = elapsedMillis === VOID ? new Long(0, 0) : elapsedMillis;
    skewSlope = skewSlope === VOID ? 0.0 : skewSlope;
    this.dl_1 = page;
    this.el_1 = widthPx;
    this.fl_1 = heightPx;
    this.gl_1 = engineVersion;
    this.hl_1 = staves;
    this.il_1 = notes;
    this.jl_1 = confidence;
    this.kl_1 = warnings;
    this.ll_1 = elapsedMillis;
    this.ml_1 = skewSlope;
  }
  protoOf(PageAnalysis).toString = function () {
    return 'PageAnalysis(page=' + this.dl_1 + ', widthPx=' + this.el_1 + ', heightPx=' + this.fl_1 + ', engineVersion=' + this.gl_1 + ', staves=' + toString_0(this.hl_1) + ', notes=' + toString_0(this.il_1) + ', confidence=' + this.jl_1 + ', warnings=' + toString_0(this.kl_1) + ', elapsedMillis=' + this.ll_1.toString() + ', skewSlope=' + this.ml_1 + ')';
  };
  protoOf(PageAnalysis).hashCode = function () {
    var result = this.dl_1;
    result = imul(result, 31) + this.el_1 | 0;
    result = imul(result, 31) + this.fl_1 | 0;
    result = imul(result, 31) + this.gl_1 | 0;
    result = imul(result, 31) + hashCode(this.hl_1) | 0;
    result = imul(result, 31) + hashCode(this.il_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.jl_1) | 0;
    result = imul(result, 31) + hashCode(this.kl_1) | 0;
    result = imul(result, 31) + this.ll_1.hashCode() | 0;
    result = imul(result, 31) + getNumberHashCode(this.ml_1) | 0;
    return result;
  };
  protoOf(PageAnalysis).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PageAnalysis))
      return false;
    var tmp0_other_with_cast = other instanceof PageAnalysis ? other : THROW_CCE();
    if (!(this.dl_1 === tmp0_other_with_cast.dl_1))
      return false;
    if (!(this.el_1 === tmp0_other_with_cast.el_1))
      return false;
    if (!(this.fl_1 === tmp0_other_with_cast.fl_1))
      return false;
    if (!(this.gl_1 === tmp0_other_with_cast.gl_1))
      return false;
    if (!equals(this.hl_1, tmp0_other_with_cast.hl_1))
      return false;
    if (!equals(this.il_1, tmp0_other_with_cast.il_1))
      return false;
    if (!equals(this.jl_1, tmp0_other_with_cast.jl_1))
      return false;
    if (!equals(this.kl_1, tmp0_other_with_cast.kl_1))
      return false;
    if (!this.ll_1.equals(tmp0_other_with_cast.ll_1))
      return false;
    if (!equals(this.ml_1, tmp0_other_with_cast.ml_1))
      return false;
    return true;
  };
  function OmrOptions(defaultClef, inkThreshold, useClassifiers) {
    defaultClef = defaultClef === VOID ? Clef_TREBLE_getInstance() : defaultClef;
    inkThreshold = inkThreshold === VOID ? 150 : inkThreshold;
    useClassifiers = useClassifiers === VOID ? true : useClassifiers;
    this.ps_1 = defaultClef;
    this.qs_1 = inkThreshold;
    this.rs_1 = useClassifiers;
  }
  protoOf(OmrOptions).toString = function () {
    return 'OmrOptions(defaultClef=' + this.ps_1.toString() + ', inkThreshold=' + this.qs_1 + ', useClassifiers=' + this.rs_1 + ')';
  };
  protoOf(OmrOptions).hashCode = function () {
    var result = this.ps_1.hashCode();
    result = imul(result, 31) + this.qs_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.rs_1) | 0;
    return result;
  };
  protoOf(OmrOptions).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof OmrOptions))
      return false;
    var tmp0_other_with_cast = other instanceof OmrOptions ? other : THROW_CCE();
    if (!this.ps_1.equals(tmp0_other_with_cast.ps_1))
      return false;
    if (!(this.qs_1 === tmp0_other_with_cast.qs_1))
      return false;
    if (!(this.rs_1 === tmp0_other_with_cast.rs_1))
      return false;
    return true;
  };
  function Clef_TREBLE_getInstance() {
    Clef_initEntries();
    return Clef_TREBLE_instance;
  }
  function Clef_BASS_getInstance() {
    Clef_initEntries();
    return Clef_BASS_instance;
  }
  function Accidental_NONE_getInstance() {
    Accidental_initEntries();
    return Accidental_NONE_instance;
  }
  function Accidental_SHARP_getInstance() {
    Accidental_initEntries();
    return Accidental_SHARP_instance;
  }
  function Accidental_FLAT_getInstance() {
    Accidental_initEntries();
    return Accidental_FLAT_instance;
  }
  function Accidental_NATURAL_getInstance() {
    Accidental_initEntries();
    return Accidental_NATURAL_instance;
  }
  function Accidental_DOUBLE_SHARP_getInstance() {
    Accidental_initEntries();
    return Accidental_DOUBLE_SHARP_instance;
  }
  function Accidental_DOUBLE_FLAT_getInstance() {
    Accidental_initEntries();
    return Accidental_DOUBLE_FLAT_instance;
  }
  function NoteheadKind_FILLED_getInstance() {
    NoteheadKind_initEntries();
    return NoteheadKind_FILLED_instance;
  }
  function NoteheadKind_HOLLOW_getInstance() {
    NoteheadKind_initEntries();
    return NoteheadKind_HOLLOW_instance;
  }
  function _get_headWeights__qdg83u($this) {
    var tmp0 = $this.ws_1;
    // Inline function 'kotlin.getValue' call
    headWeights$factory();
    return tmp0.e1();
  }
  function _get_accWeights__mm8z1r($this) {
    var tmp0 = $this.xs_1;
    // Inline function 'kotlin.getValue' call
    accWeights$factory();
    return tmp0.e1();
  }
  function NetModels$headWeights$delegate$lambda() {
    // Inline function 'kotlin.collections.map' call
    var this_0 = GlyphWeights_getInstance().so_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var tmp$ret$0 = Companion_instance.mo(joinToString_0(item, ''));
      destination.e(tmp$ret$0);
    }
    return destination;
  }
  function NetModels$accWeights$delegate$lambda() {
    // Inline function 'kotlin.collections.map' call
    var this_0 = GlyphWeights_getInstance().to_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var tmp$ret$0 = Companion_instance.mo(joinToString_0(item, ''));
      destination.e(tmp$ret$0);
    }
    return destination;
  }
  function NetModels() {
    NetModels_instance = this;
    this.ss_1 = 8;
    this.ts_1 = 24;
    this.us_1 = 24;
    this.vs_1 = 40;
    var tmp = this;
    tmp.ws_1 = lazy_0(NetModels$headWeights$delegate$lambda);
    var tmp_0 = this;
    tmp_0.xs_1 = lazy_0(NetModels$accWeights$delegate$lambda);
  }
  protoOf(NetModels).ys = function () {
    return new GlyphNet(24, 24, GlyphWeights_getInstance().oo_1, 32, 4, _get_headWeights__qdg83u(this));
  };
  protoOf(NetModels).zs = function () {
    return new GlyphNet(24, 40, GlyphWeights_getInstance().qo_1, 32, 6, _get_accWeights__mm8z1r(this));
  };
  var NetModels_instance;
  function NetModels_getInstance() {
    if (NetModels_instance == null)
      new NetModels();
    return NetModels_instance;
  }
  function headWeights$factory() {
    return getPropertyCallableRef('headWeights', 1, KProperty1, function (receiver) {
      return _get_headWeights__qdg83u(receiver);
    }, null);
  }
  function accWeights$factory() {
    return getPropertyCallableRef('accWeights', 1, KProperty1, function (receiver) {
      return _get_accWeights__mm8z1r(receiver);
    }, null);
  }
  function Hit(x, step, y, kind, score, doubtful) {
    doubtful = doubtful === VOID ? false : doubtful;
    this.at_1 = x;
    this.bt_1 = step;
    this.ct_1 = y;
    this.dt_1 = kind;
    this.et_1 = score;
    this.ft_1 = doubtful;
  }
  function sam$kotlin_Comparator$0_6(function_0) {
    this.gt_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_6).cd = function (a, b) {
    return this.gt_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_6).compare = function (a, b) {
    return this.cd(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_6).h2 = function () {
    return this.gt_1;
  };
  protoOf(sam$kotlin_Comparator$0_6).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.h2(), other.h2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_6).hashCode = function () {
    return hashCode(this.h2());
  };
  function detect$excluded($exclude, pad, x, y) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface($exclude, Collection)) {
        tmp = $exclude.o();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = $exclude.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        if (x >= (element.bi_1 - pad | 0) && x <= (element.di_1 + pad | 0) && y >= (element.ci_1 - pad | 0) && y <= (element.ei_1 + pad | 0)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function detect$ask($staff, half, sp, $band, seen, buf, $net, probs, $accept, hits, $exclude, pad, x, k, sure) {
    var y = $staff.sk() - k * half;
    if (y - 1.6 * sp < $band.zo_1 || y + 1.6 * sp > ($band.ap_1 + 1 | 0))
      return Unit_instance;
    if (detect$excluded($exclude, pad, x, y))
      return Unit_instance;
    var tmp = toLong(k).z1(32);
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = x / (0.1 * sp);
    var tmp$ret$0 = roundToInt(this_0);
    var key = tmp.c2(toLong(tmp$ret$0).b2(new Long(-1, 0)));
    if (!seen.e(key))
      return Unit_instance;
    $band.gr(x, y, sp, 8, 24, 24, buf, 0);
    $net.no(buf, 0, probs);
    var tmp0_safe_receiver = NetHeads_instance.ht_1;
    if (tmp0_safe_receiver == null)
      null;
    else
      tmp0_safe_receiver(x, y, probs);
    var score = 1.0 - probs[0];
    if (score < $accept)
      return Unit_instance;
    var kind = 1;
    var inductionVariable = 2;
    if (inductionVariable <= 3)
      do {
        var c = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (probs[c] > probs[kind])
          kind = c;
      }
       while (inductionVariable <= 3);
    if (probs[kind] < sure)
      return Unit_instance;
    hits.e(new Hit(x, k, y, kind, score, score < 0.7 && probs[kind] < 0.45));
  }
  function detect$ask$default($staff, half, sp, $band, seen, buf, $net, probs, $accept, hits, $exclude, pad, x, k, sure, $super) {
    sure = sure === VOID ? 0.0 : sure;
    return detect$ask($staff, half, sp, $band, seen, buf, $net, probs, $accept, hits, $exclude, pad, x, k, sure);
  }
  function detect$clash(sp, o, h) {
    // Inline function 'kotlin.math.abs' call
    var x = o.at_1 - h.at_1;
    var dx = Math.abs(x);
    var reach = o.dt_1 === 3 || h.dt_1 === 3 ? 1.3 : 0.75;
    return o.bt_1 === h.bt_1 && dx < reach * sp || (abs(o.bt_1 - h.bt_1 | 0) === 1 && dx < 0.8 * sp);
  }
  function detect$oneEach(sp, all, kept) {
    // Inline function 'kotlin.collections.sortedByDescending' call
    // Inline function 'kotlin.comparisons.compareByDescending' call
    var tmp = NetHeads$detect$oneEach$lambda;
    var tmp$ret$0 = new sam$kotlin_Comparator$0_6(tmp);
    var _iterator__ex2g4s = sortedWith(all, tmp$ret$0).j();
    while (_iterator__ex2g4s.k()) {
      var h = _iterator__ex2g4s.l();
      var tmp$ret$2;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var tmp_0;
        if (isInterface(kept, Collection)) {
          tmp_0 = kept.o();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$2 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s_0 = kept.j();
        while (_iterator__ex2g4s_0.k()) {
          var element = _iterator__ex2g4s_0.l();
          if (detect$clash(sp, element, h)) {
            tmp$ret$2 = false;
            break $l$block_0;
          }
        }
        tmp$ret$2 = true;
      }
      if (tmp$ret$2) {
        kept.e(h);
      }
    }
  }
  function NetHeads$detect$lambda($band, $staff) {
    return function (h) {
      return (h.bt_1 <= -2 || h.bt_1 >= 10) && !ledgerNear($band, $staff, h);
    };
  }
  function NetHeads$detect$lambda_0(it) {
    return it.fi_1;
  }
  function NetHeads$detect$lambda_1(it) {
    return it.gi_1;
  }
  function NetHeads$detect$oneEach$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.et_1;
    var tmp$ret$1 = a.et_1;
    return compareValues(tmp, tmp$ret$1);
  }
  function NetHeads() {
    this.ht_1 = null;
  }
  protoOf(NetHeads).it = function (band, staff, headerEndX, net, ruleHeads, exclude, accept) {
    var sp = staff.nj();
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = 0.2 * sp;
    var pad = roundToInt(this_0);
    var half = sp / 2.0;
    var x0 = headerEndX;
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = staff.jj_1 + 0.5 * sp;
    var x1 = roundToInt(this_1);
    var spots = ArrayList_init_$Create$();
    var _iterator__ex2g4s = HeadCandidates_instance.gp(band, staff, x0, x1).j();
    $l$loop: while (_iterator__ex2g4s.k()) {
      var s = _iterator__ex2g4s.l();
      if (s.vo_1 < staff.lj_1 || s.vo_1 > staff.mj_1)
        continue $l$loop;
      spots.e(to(s.uo_1, s.wo_1));
    }
    var _iterator__ex2g4s_0 = ruleHeads.j();
    while (_iterator__ex2g4s_0.k()) {
      var c = _iterator__ex2g4s_0.l();
      // Inline function 'kotlin.math.roundToInt' call
      var this_2 = (staff.sk() - c.gi_1) / half;
      var k = roundToInt(this_2);
      var inductionVariable = -1;
      if (inductionVariable <= 1)
        do {
          var dk = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          spots.e(to(c.fi_1, k + dk | 0));
        }
         while (inductionVariable <= 1);
    }
    var buf = new Float32Array(576);
    var probs = new Float32Array(4);
    var hits = ArrayList_init_$Create$();
    var seen = HashSet_init_$Create$();
    var _iterator__ex2g4s_1 = spots.j();
    while (_iterator__ex2g4s_1.k()) {
      var _destruct__k2r9zo = _iterator__ex2g4s_1.l();
      var x = _destruct__k2r9zo.ic();
      var k_0 = _destruct__k2r9zo.jc();
      detect$ask$default(staff, half, sp, band, seen, buf, net, probs, accept, hits, exclude, pad, x, k_0);
    }
    var kept = ArrayList_init_$Create$();
    detect$oneEach(sp, hits, kept);
    var found = hits.m();
    var _iterator__ex2g4s_2 = toList(kept).j();
    while (_iterator__ex2g4s_2.k()) {
      var h = _iterator__ex2g4s_2.l();
      // Inline function 'kotlin.floatArrayOf' call
      var indexedObject = new Float32Array([0.9, 1.05, 1.2, 1.35]);
      var inductionVariable_0 = 0;
      var last = indexedObject.length;
      while (inductionVariable_0 < last) {
        var d = indexedObject[inductionVariable_0];
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        // Inline function 'kotlin.intArrayOf' call
        var indexedObject_0 = new Int32Array([-1, 1]);
        var inductionVariable_1 = 0;
        var last_0 = indexedObject_0.length;
        while (inductionVariable_1 < last_0) {
          var side = indexedObject_0[inductionVariable_1];
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var inductionVariable_2 = -1;
          if (inductionVariable_2 <= 1)
            do {
              var dk_0 = inductionVariable_2;
              inductionVariable_2 = inductionVariable_2 + 1 | 0;
              detect$ask(staff, half, sp, band, seen, buf, net, probs, accept, hits, exclude, pad, h.at_1 + side * d * sp, h.bt_1 + dk_0 | 0, 0.6);
            }
             while (inductionVariable_2 <= 1);
        }
      }
    }
    detect$oneEach(sp, hits.b1(found, hits.m()), kept);
    removeAll(kept, NetHeads$detect$lambda(band, staff));
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(kept, 10));
    var _iterator__ex2g4s_3 = kept.j();
    while (_iterator__ex2g4s_3.k()) {
      var item = _iterator__ex2g4s_3.l();
      var hw = (item.dt_1 === 3 ? 0.85 : 0.6) * sp;
      var hh = 0.5 * sp;
      // Inline function 'kotlin.math.roundToInt' call
      var this_3 = item.at_1 - hw;
      var tmp = roundToInt(this_3);
      // Inline function 'kotlin.math.roundToInt' call
      var this_4 = item.ct_1 - hh;
      var tmp_0 = roundToInt(this_4);
      // Inline function 'kotlin.math.roundToInt' call
      var this_5 = item.at_1 + hw;
      var tmp_1 = roundToInt(this_5);
      // Inline function 'kotlin.math.roundToInt' call
      var this_6 = item.ct_1 + hh;
      var tmp$ret$8 = roundToInt(this_6);
      // Inline function 'kotlin.also' call
      var this_7 = new NoteheadCandidate(item.at_1, item.ct_1, new IntRect(tmp, tmp_0, tmp_1, tmp$ret$8), item.dt_1 === 1 ? NoteheadKind_FILLED_getInstance() : NoteheadKind_HOLLOW_getInstance());
      this_7.ji_1 = item.ft_1;
      this_7.ki_1 = item.dt_1 === 3;
      destination.e(this_7);
    }
    var tmp_2 = destination;
    var tmp_3 = NetHeads$detect$lambda_0;
    return sortedWith(tmp_2, compareBy([tmp_3, NetHeads$detect$lambda_1]));
  };
  protoOf(NetHeads).jt = function (band, staff, headerEndX, net, ruleHeads, exclude, accept, $super) {
    exclude = exclude === VOID ? emptyList() : exclude;
    accept = accept === VOID ? 0.5 : accept;
    return $super === VOID ? this.it(band, staff, headerEndX, net, ruleHeads, exclude, accept) : $super.it.call(this, band, staff, headerEndX, net, ruleHeads, exclude, accept);
  };
  var NetHeads_instance;
  function NetHeads_getInstance() {
    return NetHeads_instance;
  }
  function ledgerNear(band, staff, h) {
    var sp = staff.nj();
    var below = h.bt_1 <= -2;
    var edge = below ? staff.sk() : staff.rk();
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = 0.35 * sp;
    var probe = roundToInt(this_0);
    var xa = h.at_1 - 2.5 * sp;
    var xb = h.at_1 + 2.5 * sp;
    // Inline function 'kotlin.math.roundToInt' call
    var darkest = roundToInt(edge);
    var widest = darkest;
    var bestMean = -1.0;
    var bestCount = -1;
    // Inline function 'kotlin.math.roundToInt' call
    var inductionVariable = roundToInt(edge) - probe | 0;
    // Inline function 'kotlin.math.roundToInt' call
    var last = roundToInt(edge) + probe | 0;
    if (inductionVariable <= last)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var m = band.fp(xa, y, xb, y + 1.0);
        if (m > bestMean) {
          bestMean = m;
          darkest = y;
        }
        var n = 0;
        var x = numberToInt(xa);
        while (x < xb) {
          if (band.fp(x, y, x + 1.0, y + 1.0) > 0.25) {
            n = n + 1 | 0;
          }
          x = x + 1 | 0;
        }
        if (n > bestCount) {
          bestCount = n;
          widest = y;
        }
      }
       while (!(y === last));
    // Inline function 'kotlin.math.ceil' call
    var x_0 = staff.kj_1;
    var tmp$ret$4 = Math.ceil(x_0);
    var win = numberToInt(tmp$ret$4) + 2 | 0;
    var lineInk = band.fp(xa, darkest - (win / 2 | 0) | 0, xb, (darkest - (win / 2 | 0) | 0) + win | 0) * win;
    var tmp5 = distinct(listOf([edge, darkest, widest]));
    var tmp$ret$5;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(tmp5, Collection)) {
        tmp = tmp5.o();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$5 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp5.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        if (ledgerAt(band, staff, h.at_1, element + (below ? sp : -sp), win, lineInk)) {
          tmp$ret$5 = true;
          break $l$block_0;
        }
      }
      tmp$ret$5 = false;
    }
    return tmp$ret$5;
  }
  function ledgerAt(band, staff, hx, ly, win, lineInk) {
    var sp = staff.nj();
    // Inline function 'kotlin.math.roundToInt' call
    var cx = roundToInt(hx);
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = 0.35 * sp;
    var reach = roundToInt(this_0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = 0.15 * sp;
    // Inline function 'kotlin.math.max' call
    var b = roundToInt(this_1);
    var drift = Math.max(2, b);
    // Inline function 'kotlin.math.max' call
    var b_0 = 0.35 * lineInk;
    var need = Math.max(0.3, b_0);
    // Inline function 'kotlin.math.roundToInt' call
    var inductionVariable = (roundToInt(ly) - drift | 0) - (win / 2 | 0) | 0;
    // Inline function 'kotlin.math.roundToInt' call
    var last = (roundToInt(ly) + drift | 0) - (win / 2 | 0) | 0;
    if (inductionVariable <= last)
      $l$loop: do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.flatMap' call
        var tmp0 = numberRangeToNumber(0, reach);
        // Inline function 'kotlin.collections.flatMapTo' call
        var destination = ArrayList_init_$Create$();
        var inductionVariable_0 = tmp0.ae_1;
        var last_0 = tmp0.be_1;
        if (inductionVariable_0 <= last_0)
          do {
            var element = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var it = element;
            var list = listOf([cx - it | 0, cx + it | 0]);
            addAll(destination, list);
          }
           while (!(element === last_0));
        var tmp$ret$11;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s = destination.j();
          while (_iterator__ex2g4s.k()) {
            var element_0 = _iterator__ex2g4s.l();
            if (ledgerAt$ink(band, win, need, y, element_0)) {
              tmp$ret$11 = element_0;
              break $l$block;
            }
          }
          tmp$ret$11 = null;
        }
        var tmp0_elvis_lhs = tmp$ret$11;
        var tmp;
        if (tmp0_elvis_lhs == null) {
          continue $l$loop;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        var start = tmp;
        var l = start;
        while ((ledgerAt$ink(band, win, need, y, l - 1 | 0) || ledgerAt$ink(band, win, need, y, l - 2 | 0)) && (start - l | 0) < 4 * sp) {
          l = l - 1 | 0;
        }
        var r = start;
        while ((ledgerAt$ink(band, win, need, y, r + 1 | 0) || ledgerAt$ink(band, win, need, y, r + 2 | 0)) && (r - start | 0) < 4 * sp) {
          r = r + 1 | 0;
        }
        if (((r - l | 0) + 1 | 0) >= 1.0 * sp)
          return true;
      }
       while (!(y === last));
    return false;
  }
  function inkHeight($this, img, x0, x1, y, sp) {
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = y - 2.2 * sp;
    var tmp$ret$0 = roundToInt(this_0);
    var ya = coerceAtLeast(tmp$ret$0, 0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = y + 2.2 * sp;
    var tmp$ret$1 = roundToInt(this_1);
    var yb = coerceAtMost(tmp$ret$1, img.dj_1 - 1 | 0);
    var xa = coerceAtLeast(x0, 0);
    var xb = coerceAtMost(x1, img.cj_1 - 1 | 0);
    // Inline function 'kotlin.math.roundToInt' call
    var tmp$ret$2 = roundToInt(y);
    var yc = coerceIn(tmp$ret$2, ya, yb);
    var top = yc;
    var y0 = yc;
    var gap = 0;
    while ((top - 1 | 0) >= ya && gap <= 1) {
      top = top - 1 | 0;
      if (inkHeight$rowInk(xa, xb, img, top)) {
        gap = 0;
        y0 = top;
      } else {
        gap = gap + 1 | 0;
      }
    }
    var bottom = yc;
    var y1 = yc;
    gap = 0;
    while ((bottom + 1 | 0) <= yb && gap <= 1) {
      bottom = bottom + 1 | 0;
      if (inkHeight$rowInk(xa, xb, img, bottom)) {
        gap = 0;
        y1 = bottom;
      } else {
        gap = gap + 1 | 0;
      }
    }
    return (y1 - y0 | 0) + 1 | 0;
  }
  function rise($this, img, x0, x1, y, sp) {
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = y - 3.0 * sp;
    var tmp$ret$0 = roundToInt(this_0);
    var ya = coerceAtLeast(tmp$ret$0, 0);
    var xa = coerceAtLeast(x0, 0);
    var xb = coerceAtMost(x1, img.cj_1 - 1 | 0);
    // Inline function 'kotlin.math.roundToInt' call
    var tmp$ret$1 = roundToInt(y);
    var yc = coerceIn(tmp$ret$1, 0, img.dj_1 - 1 | 0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = 0.3 * sp;
    // Inline function 'kotlin.math.max' call
    var b = roundToInt(this_1);
    var allow = Math.max(2, b);
    var top = yc;
    var yy = yc;
    var gap = 0;
    while ((yy - 1 | 0) >= ya && gap <= allow) {
      yy = yy - 1 | 0;
      if (rise$rowInk(xa, xb, img, yy)) {
        top = yy;
        gap = 0;
      } else {
        gap = gap + 1 | 0;
      }
    }
    return (yc - top | 0) / sp;
  }
  function evenPair($this, img, a, b, y, sp) {
    var mid = (a + b | 0) / 2 | 0;
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = y - 2.4 * sp;
    var tmp$ret$0 = roundToInt(this_0);
    var y0 = coerceAtLeast(tmp$ret$0, 0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = y + 1.4 * sp;
    var tmp$ret$1 = roundToInt(this_1);
    var y1 = coerceAtMost(tmp$ret$1, img.dj_1 - 1 | 0);
    var tmp0_elvis_lhs = evenPair$extent(y0, y1, img, a, mid);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var l = tmp;
    var tmp1_elvis_lhs = evenPair$extent(y0, y1, img, mid + 1 | 0, b);
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return false;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var r = tmp_0;
    var tol = 0.3 * sp;
    return abs(l.hc_1 - r.hc_1 | 0) <= tol;
  }
  function inkHeight$rowInk(xa, xb, $img, yy) {
    var inductionVariable = xa;
    if (inductionVariable <= xb)
      do {
        var x = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!($img.ej_1[imul(yy, $img.cj_1) + x | 0] === 0))
          return true;
      }
       while (!(x === xb));
    return false;
  }
  function rise$rowInk(xa, xb, $img, yy) {
    var inductionVariable = xa;
    if (inductionVariable <= xb)
      do {
        var x = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!($img.ej_1[imul(yy, $img.cj_1) + x | 0] === 0))
          return true;
      }
       while (!(x === xb));
    return false;
  }
  function evenPair$extent(y0, y1, $img, x0, x1) {
    var top = -1;
    var bottom = -1;
    var inductionVariable = y0;
    if (inductionVariable <= y1)
      do {
        var yy = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = x0;
        if (inductionVariable_0 <= x1)
          $l$loop: do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (!($img.ej_1[imul(yy, $img.cj_1) + x | 0] === 0)) {
              if (top < 0)
                top = yy;
              bottom = yy;
              break $l$loop;
            }
          }
           while (!(x === x1));
      }
       while (!(yy === y1));
    return top < 0 ? null : to(top, bottom);
  }
  function NetAccidentals() {
    this.kt_1 = null;
  }
  protoOf(NetAccidentals).lt = function (accImage, band, staff, headerEndX, notes, net, accept, stems) {
    var sp = staff.nj();
    var w = accImage.cj_1;
    var h = accImage.dj_1;
    var buf = new Float32Array(960);
    var probs = new Float32Array(6);
    var reach = 5.1 * sp;
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = 0.12 * sp;
    // Inline function 'kotlin.math.max' call
    var b = roundToInt(this_0);
    var minRun = Math.max(2, b);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = 0.15 * sp;
    // Inline function 'kotlin.math.max' call
    var b_0 = roundToInt(this_1);
    var bridge = Math.max(1, b_0);
    var _iterator__ex2g4s = notes.j();
    $l$loop_5: while (_iterator__ex2g4s.k()) {
      var n = _iterator__ex2g4s.l();
      var y = n.gi_1;
      if (y - 2.6 * sp < band.zo_1 || y + 2.6 * sp > (band.ap_1 + 1 | 0))
        continue $l$loop_5;
      // Inline function 'kotlin.math.roundToInt' call
      var this_2 = 0.5 * sp;
      var tmp8 = headerEndX - roundToInt(this_2) | 0;
      // Inline function 'kotlin.math.roundToInt' call
      var this_3 = n.fi_1 - reach;
      // Inline function 'kotlin.math.max' call
      var b_1 = roundToInt(this_3);
      var tmp$ret$6 = Math.max(tmp8, b_1);
      var xa = coerceAtLeast(tmp$ret$6, 0);
      var tmp10 = n.hi_1.bi_1 - 1 | 0;
      // Inline function 'kotlin.math.min' call
      var b_2 = w - 1 | 0;
      var xb = Math.min(tmp10, b_2);
      if ((xb - xa | 0) < minRun)
        continue $l$loop_5;
      // Inline function 'kotlin.math.roundToInt' call
      var this_4 = y - 1.1 * sp;
      var tmp$ret$8 = roundToInt(this_4);
      var ya = coerceIn(tmp$ret$8, 0, h - 1 | 0);
      // Inline function 'kotlin.math.roundToInt' call
      var this_5 = y + 1.1 * sp;
      var tmp$ret$9 = roundToInt(this_5);
      var yb = coerceIn(tmp$ret$9, 0, h - 1 | 0);
      var runs = ArrayList_init_$Create$();
      var end = -1;
      var last = -1;
      var inductionVariable = xb;
      if (xa <= inductionVariable)
        do {
          var x = inductionVariable;
          inductionVariable = inductionVariable + -1 | 0;
          var ink = false;
          var inductionVariable_0 = ya;
          if (inductionVariable_0 <= yb)
            $l$loop_1: do {
              var yy = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              if (!(accImage.ej_1[imul(yy, w) + x | 0] === 0)) {
                ink = true;
                break $l$loop_1;
              }
            }
             while (!(yy === yb));
          if (ink) {
            if (end < 0)
              end = x;
            last = x;
          } else if (end >= 0 && (last - x | 0) > bridge) {
            runs.e(to(last, end));
            end = -1;
          }
        }
         while (!(x === xa));
      if (end >= 0) {
        runs.e(to(last, end));
      }
      var best = -1;
      var bestX = 0.0;
      var bestP = 0.0;
      var _iterator__ex2g4s_0 = runs.j();
      $l$loop_4: while (_iterator__ex2g4s_0.k()) {
        var _destruct__k2r9zo = _iterator__ex2g4s_0.l();
        var a = _destruct__k2r9zo.ic();
        var b_3 = _destruct__k2r9zo.jc();
        if (((b_3 - a | 0) + 1 | 0) < minRun)
          continue $l$loop_4;
        var width = (b_3 - a | 0) + 1 | 0;
        // Inline function 'kotlin.math.roundToInt' call
        var this_6 = width / (0.7 * sp);
        // Inline function 'kotlin.math.max' call
        var b_4 = roundToInt(this_6);
        var count = Math.max(1, b_4);
        var xs = ArrayList_init_$Create$();
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < count)
          do {
            var i = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            xs.e(a + (i + 0.5) * width / count);
          }
           while (inductionVariable_1 < count);
        if (width >= 0.9 * sp) {
          xs.e(a + width / 2.0);
        }
        var doubleX = -1.0;
        var doubleP = 0.0;
        var _iterator__ex2g4s_1 = xs.j();
        $l$loop_3: while (_iterator__ex2g4s_1.k()) {
          var x_0 = _iterator__ex2g4s_1.l();
          band.gr(x_0, y, sp, 8, 24, 40, buf, 0);
          net.no(buf, 0, probs);
          var tmp0_safe_receiver = this.kt_1;
          if (tmp0_safe_receiver == null)
            null;
          else
            tmp0_safe_receiver(x_0, y, probs);
          var k = 1;
          var inductionVariable_2 = 2;
          if (inductionVariable_2 <= 5)
            do {
              var c = inductionVariable_2;
              inductionVariable_2 = inductionVariable_2 + 1 | 0;
              if (probs[c] > probs[k])
                k = c;
            }
             while (inductionVariable_2 <= 5);
          var p = probs[k];
          if (p < accept || p < probs[0])
            continue $l$loop_3;
          if (k === 5 && p > doubleP) {
            doubleX = x_0;
            doubleP = p;
          }
          if (best < 0 || x_0 > bestX) {
            best = k;
            bestX = x_0;
            bestP = p;
          }
        }
        if (best === 2 && doubleX >= 0 && bestX - doubleX <= 1.2 * sp && evenPair(this, accImage, a, b_3, y, sp)) {
          best = 5;
          bestX = doubleX;
          bestP = doubleP;
        }
        var tmp;
        if (best === 4) {
          // Inline function 'kotlin.math.roundToInt' call
          var this_7 = bestX - 0.45 * sp;
          var tmp_0 = roundToInt(this_7);
          // Inline function 'kotlin.math.roundToInt' call
          var this_8 = bestX + 0.45 * sp;
          var tmp$ret$13 = roundToInt(this_8);
          tmp = inkHeight(this, accImage, tmp_0, tmp$ret$13, y, sp) > 1.35 * sp;
        } else {
          tmp = false;
        }
        if (tmp) {
          best = -1;
        }
        if (best === 2) {
          // Inline function 'kotlin.math.min' call
          var b_5 = bestX - 0.7 * sp;
          // Inline function 'kotlin.math.roundToInt' call
          var this_9 = Math.min(a, b_5) - 0.4 * sp;
          var x0 = roundToInt(this_9);
          var tmp_1 = stems == null ? accImage : stems;
          // Inline function 'kotlin.math.roundToInt' call
          var this_10 = bestX + 0.5 * sp;
          // Inline function 'kotlin.math.min' call
          var b_6 = roundToInt(this_10);
          var tmp$ret$17 = Math.min(b_3, b_6);
          if (rise(this, tmp_1, x0, tmp$ret$17, y, sp) < 1.2)
            best = -1;
        }
        if (best >= 0)
          break $l$loop_4;
      }
      if (best < 0)
        continue $l$loop_5;
      var tmp_2 = n;
      switch (best) {
        case 1:
          tmp_2.li_1 = Accidental_SHARP_getInstance();
          break;
        case 2:
          tmp_2.li_1 = Accidental_FLAT_getInstance();
          break;
        case 3:
          tmp_2.li_1 = Accidental_NATURAL_getInstance();
          break;
        case 4:
          tmp_2.li_1 = Accidental_DOUBLE_SHARP_getInstance();
          break;
        default:
          tmp_2.li_1 = Accidental_DOUBLE_FLAT_getInstance();
          break;
      }
      var tmp_3 = n;
      // Inline function 'kotlin.math.roundToInt' call
      var this_11 = bestX - 0.5 * sp;
      var tmp_4 = roundToInt(this_11);
      // Inline function 'kotlin.math.roundToInt' call
      var this_12 = y - 1.5 * sp;
      var tmp_5 = roundToInt(this_12);
      // Inline function 'kotlin.math.roundToInt' call
      var this_13 = bestX + 0.5 * sp;
      var tmp_6 = roundToInt(this_13);
      // Inline function 'kotlin.math.roundToInt' call
      var this_14 = y + 1.2 * sp;
      var tmp$ret$21 = roundToInt(this_14);
      tmp_3.mi_1 = new IntRect(tmp_4, tmp_5, tmp_6, tmp$ret$21);
    }
  };
  protoOf(NetAccidentals).mt = function (accImage, band, staff, headerEndX, notes, net, accept, stems, $super) {
    accept = accept === VOID ? 0.5 : accept;
    stems = stems === VOID ? null : stems;
    var tmp;
    if ($super === VOID) {
      this.lt(accImage, band, staff, headerEndX, notes, net, accept, stems);
      tmp = Unit_instance;
    } else {
      tmp = $super.lt.call(this, accImage, band, staff, headerEndX, notes, net, accept, stems);
    }
    return tmp;
  };
  var NetAccidentals_instance;
  function NetAccidentals_getInstance() {
    return NetAccidentals_instance;
  }
  function ledgerAt$ink($band, $win, need, y, x) {
    return $band.fp(x, y, x + 1.0, y + $win | 0) * $win >= need;
  }
  function NoteheadCandidate(cx, cy, rect, kind) {
    this.fi_1 = cx;
    this.gi_1 = cy;
    this.hi_1 = rect;
    this.ii_1 = kind;
    this.ji_1 = false;
    this.ki_1 = false;
    this.li_1 = Accidental_NONE_getInstance();
    this.mi_1 = null;
  }
  function Stats() {
    this.nt_1 = 0;
    this.ot_1 = 0;
    this.pt_1 = 0;
    this.qt_1 = 0;
  }
  function inkRun($this, bin, x, y, dx, dy, max) {
    var cx = x;
    var cy = y;
    var n = 0;
    while (n < max && (0 <= cx ? cx < bin.cj_1 : false) && (0 <= cy ? cy < bin.dj_1 : false) && !(bin.ej_1[imul(cy, bin.cj_1) + cx | 0] === 0)) {
      n = n + 1 | 0;
      cx = cx + dx | 0;
      cy = cy + dy | 0;
    }
    return n;
  }
  function measureFilledExtent($this, bin, noLines, cx, cy, sp) {
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = 0.62 * sp;
    var maxH = roundToInt(this_0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = 0.52 * sp;
    var maxV = roundToInt(this_1);
    var l = cx;
    $l$loop: while (true) {
      var tmp;
      if (l > 0 && (cx - l | 0) < maxH) {
        // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
        var x = l - 1 | 0;
        tmp = !(noLines.ej_1[imul(cy, noLines.cj_1) + x | 0] === 0);
      } else {
        tmp = false;
      }
      if (!tmp) {
        break $l$loop;
      }
      l = l - 1 | 0;
    }
    var r = cx;
    $l$loop_0: while (true) {
      var tmp_0;
      if (r < (bin.cj_1 - 1 | 0) && (r - cx | 0) < maxH) {
        // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
        var x_0 = r + 1 | 0;
        tmp_0 = !(noLines.ej_1[imul(cy, noLines.cj_1) + x_0 | 0] === 0);
      } else {
        tmp_0 = false;
      }
      if (!tmp_0) {
        break $l$loop_0;
      }
      r = r + 1 | 0;
    }
    var t = cy;
    $l$loop_1: while (true) {
      var tmp_1;
      if (t > 0 && (cy - t | 0) < maxV) {
        // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
        var y = t - 1 | 0;
        tmp_1 = !(bin.ej_1[imul(y, bin.cj_1) + cx | 0] === 0);
      } else {
        tmp_1 = false;
      }
      if (!tmp_1) {
        break $l$loop_1;
      }
      t = t - 1 | 0;
    }
    var b = cy;
    $l$loop_2: while (true) {
      var tmp_2;
      if (b < (bin.dj_1 - 1 | 0) && (b - cy | 0) < maxV) {
        // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
        var y_0 = b + 1 | 0;
        tmp_2 = !(bin.ej_1[imul(y_0, bin.cj_1) + cx | 0] === 0);
      } else {
        tmp_2 = false;
      }
      if (!tmp_2) {
        break $l$loop_2;
      }
      b = b + 1 | 0;
    }
    var tmp14 = cx - l | 0;
    // Inline function 'kotlin.math.min' call
    var b_0 = r - cx | 0;
    var tmp_3 = Math.min(tmp14, b_0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_2 = 0.5 * sp;
    var tmp$ret$7 = roundToInt(this_2);
    var hx = coerceAtLeast(tmp_3, tmp$ret$7);
    var tmp17 = cy - t | 0;
    // Inline function 'kotlin.math.min' call
    var b_1 = b - cy | 0;
    var tmp_4 = Math.min(tmp17, b_1);
    // Inline function 'kotlin.math.roundToInt' call
    var this_3 = 0.45 * sp;
    var tmp$ret$9 = roundToInt(this_3);
    var hy = coerceAtLeast(tmp_4, tmp$ret$9);
    return new IntRect(cx - hx | 0, cy - hy | 0, cx + hx | 0, cy + hy | 0);
  }
  function detect$inFilledHead(out, x, y) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(out, Collection)) {
        tmp = out.o();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = out.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        if (element.ii_1.equals(NoteheadKind_FILLED_getInstance()) && x >= element.hi_1.bi_1 && x <= element.hi_1.di_1 && y >= element.hi_1.ci_1 && y <= element.hi_1.ei_1) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function detect$thinAt(sp, h, ink, w, $bin, x, y) {
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = 0.7 * sp;
    var d = roundToInt(this_0);
    var inductionVariable = coerceAtLeast(y - d | 0, 0);
    var last = coerceAtMost(y + d | 0, h - 1 | 0);
    if (inductionVariable <= last)
      do {
        var yy = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(ink[imul(yy, w) + x | 0] === 0) && $bin.rt(x, yy) <= 0.25 * sp)
          return true;
      }
       while (!(yy === last));
    return false;
  }
  function detect$tallAt(w, $bin, sp, h, ink, x, y) {
    return (0 <= x ? x < w : false) && $bin.st(x, y) > 1.6 * sp && detect$thinAt(sp, h, ink, w, $bin, x, y);
  }
  function detect$whiteRun(h, ink, w, c, x, y) {
    if (!(0 <= y ? y < h : false))
      return 0;
    if (!(ink[imul(y, w) + x | 0] === 0))
      return 0;
    var l = x;
    while ((l - 1 | 0) >= (c.ni_1 - 1 | 0) && (l - 1 | 0) >= 0 && ink[(imul(y, w) + l | 0) - 1 | 0] === 0) {
      l = l - 1 | 0;
    }
    var r = x;
    while ((r + 1 | 0) <= (c.pi_1 + 1 | 0) && (r + 1 | 0) < w && ink[(imul(y, w) + r | 0) + 1 | 0] === 0) {
      r = r + 1 | 0;
    }
    return (r - l | 0) + 1 | 0;
  }
  function detect$ledgerFor($staff, sp, h, $bin, y, x) {
    var tmp;
    if (y > $staff.sk() + 1.25 * sp) {
      tmp = $staff.sk() + sp;
    } else if (y < $staff.rk() - 1.25 * sp) {
      tmp = $staff.rk() - sp;
    } else {
      return true;
    }
    var ly = tmp;
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = $staff.kj_1 + 2.0;
    var reach = roundToInt(this_0);
    // Inline function 'kotlin.math.roundToInt' call
    var yc = roundToInt(ly);
    var inductionVariable = coerceAtLeast(yc - reach | 0, 0);
    var last = coerceAtMost(yc + reach | 0, h - 1 | 0);
    if (inductionVariable <= last)
      do {
        var yy = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp_0;
        // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
        var y_0 = yy;
        if (!($bin.ej_1[imul(y_0, $bin.cj_1) + x | 0] === 0)) {
          tmp_0 = $bin.rt(x, yy) >= 1.5 * sp;
        } else {
          tmp_0 = false;
        }
        if (tmp_0)
          return true;
      }
       while (!(yy === last));
    return false;
  }
  function detect$passesBy$end($y, h, w, $bin, x0, dy) {
    var cx = x0;
    var cy = $y;
    $l$loop_0: while (true) {
      var containsArg = cy + dy | 0;
      if (!(0 <= containsArg ? containsArg < h : false)) {
        break $l$loop_0;
      }
      var tmp0 = listOf([cx, cx - 1 | 0, cx + 1 | 0]);
      var tmp$ret$2;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s = tmp0.j();
        while (_iterator__ex2g4s.k()) {
          var element = _iterator__ex2g4s.l();
          var tmp;
          if ((0 <= element ? element < w : false) && abs(element - x0 | 0) <= 2) {
            // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
            var y = cy + dy | 0;
            tmp = !($bin.ej_1[imul(y, $bin.cj_1) + element | 0] === 0);
          } else {
            tmp = false;
          }
          if (tmp) {
            tmp$ret$2 = element;
            break $l$block;
          }
        }
        tmp$ret$2 = null;
      }
      var tmp0_elvis_lhs = tmp$ret$2;
      var tmp_0;
      if (tmp0_elvis_lhs == null) {
        break $l$loop_0;
      } else {
        tmp_0 = tmp0_elvis_lhs;
      }
      var nx = tmp_0;
      cx = nx;
      cy = cy + dy | 0;
    }
    return cy;
  }
  function detect$passesBy(w, $bin, sp, h, c, x, y) {
    var inductionVariable = x - 1 | 0;
    var last = x + 1 | 0;
    if (inductionVariable <= last)
      $l$loop: do {
        var xx = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp;
        if (!(0 <= xx ? xx < w : false)) {
          tmp = true;
        } else {
          // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
          var x_0 = xx;
          tmp = !!($bin.ej_1[imul(y, $bin.cj_1) + x_0 | 0] === 0);
        }
        if (tmp)
          continue $l$loop;
        if (detect$passesBy$end(y, h, w, $bin, xx, -1) < c.oi_1 - 0.5 * sp && detect$passesBy$end(y, h, w, $bin, xx, 1) > c.qi_1 + 0.5 * sp)
          return true;
      }
       while (!(xx === last));
    return false;
  }
  function detect$widestWhite(ink, w, c, y) {
    var best = 0;
    var run = 0;
    var inductionVariable = c.ni_1;
    var last = c.pi_1;
    if (inductionVariable <= last)
      do {
        var x = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (ink[imul(y, w) + x | 0] === 0) {
          run = run + 1 | 0;
          if (run > best)
            best = run;
        } else
          run = 0;
      }
       while (!(x === last));
    return best;
  }
  function detect$stackedAt(w, $bin, h, out, sp, c, cyI, x) {
    var tmp;
    if (!(0 <= x ? x < w : false)) {
      tmp = true;
    } else {
      // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
      tmp = !!($bin.ej_1[imul(cyI, $bin.cj_1) + x | 0] === 0);
    }
    if (tmp)
      return false;
    var t = cyI;
    $l$loop: while (true) {
      var tmp_0;
      if (t > 0) {
        // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
        var y = t - 1 | 0;
        tmp_0 = !($bin.ej_1[imul(y, $bin.cj_1) + x | 0] === 0);
      } else {
        tmp_0 = false;
      }
      if (!tmp_0) {
        break $l$loop;
      }
      t = t - 1 | 0;
    }
    var b = cyI;
    $l$loop_0: while (true) {
      var tmp_1;
      if (b < (h - 1 | 0)) {
        // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
        var y_0 = b + 1 | 0;
        tmp_1 = !($bin.ej_1[imul(y_0, $bin.cj_1) + x | 0] === 0);
      } else {
        tmp_1 = false;
      }
      if (!tmp_1) {
        break $l$loop_0;
      }
      b = b + 1 | 0;
    }
    var tmp$ret$3;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_2;
      if (isInterface(out, Collection)) {
        tmp_2 = out.o();
      } else {
        tmp_2 = false;
      }
      if (tmp_2) {
        tmp$ret$3 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = out.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        if (x >= (element.hi_1.bi_1 - 1 | 0) && x <= (element.hi_1.di_1 + 1 | 0) && (element.hi_1.ei_1 < c.oi_1 && element.hi_1.ei_1 >= c.oi_1 - sp && b <= c.qi_1 + 0.5 * sp || (element.hi_1.ci_1 > c.qi_1 && element.hi_1.ci_1 <= c.qi_1 + sp && t >= c.oi_1 - 0.5 * sp))) {
          tmp$ret$3 = true;
          break $l$block_0;
        }
      }
      tmp$ret$3 = false;
    }
    return tmp$ret$3;
  }
  function detect$strokeAt(w, $bin, sp, h, ink, out, c, cyI, x) {
    return detect$tallAt(w, $bin, sp, h, ink, x, cyI) && !detect$stackedAt(w, $bin, h, out, sp, c, cyI, x);
  }
  function NoteheadDetector$detect$lambda($scratch) {
    return function (it) {
      return $scratch[it] === 2;
    };
  }
  function NoteheadDetector$detect$lambda_0($ink) {
    return function (it) {
      return $ink[it] === 0;
    };
  }
  function NoteheadDetector$detect$lambda_1($drop) {
    return function (it) {
      return $drop.z(it);
    };
  }
  function NoteheadDetector$detect$lambda_2(it) {
    return it.fi_1;
  }
  function NoteheadDetector$detect$lambda_3(it) {
    return it.gi_1;
  }
  function NoteheadDetector() {
    this.tt_1 = false;
    this.ut_1 = null;
    this.vt_1 = null;
  }
  protoOf(NoteheadDetector).wt = function (bin, noLines, staff, headerEndX, scratch, visited, labeler, stats) {
    var out = ArrayList_init_$Create$();
    var sp = staff.nj();
    var w = bin.cj_1;
    var h = bin.dj_1;
    var x0 = coerceIn(headerEndX, 0, w - 1 | 0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = staff.jj_1 + sp * 0.5;
    var tmp$ret$0 = roundToInt(this_0);
    var x1 = coerceIn(tmp$ret$0, 0, w - 1 | 0);
    var y0 = coerceIn(staff.lj_1, 0, h - 1 | 0);
    var y1 = coerceIn(staff.mj_1, 0, h - 1 | 0);
    if (x0 >= x1 || y0 >= y1)
      return out;
    var region = new IntRect(x0, y0, x1, y1);
    var ink = bin.ej_1;
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = 0.78 * sp;
    var minRun = roundToInt(this_1);
    var inductionVariable = x0;
    if (inductionVariable <= x1)
      do {
        var x = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var y = y0;
        while (y <= y1) {
          if (!(ink[imul(y, w) + x | 0] === 0)) {
            var e = y;
            while ((e + 1 | 0) <= y1 && !(ink[imul(e + 1 | 0, w) + x | 0] === 0)) {
              e = e + 1 | 0;
            }
            if (((e - y | 0) + 1 | 0) >= minRun) {
              var inductionVariable_0 = y;
              var last = e;
              if (inductionVariable_0 <= last)
                do {
                  var yy = inductionVariable_0;
                  inductionVariable_0 = inductionVariable_0 + 1 | 0;
                  scratch[imul(yy, w) + x | 0] = 1;
                }
                 while (!(yy === last));
            }
            y = e + 1 | 0;
          } else {
            y = y + 1 | 0;
          }
        }
      }
       while (!(x === x1));
    var inductionVariable_1 = y0;
    if (inductionVariable_1 <= y1)
      do {
        var y_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var row = imul(y_0, w);
        var x_0 = x0;
        $l$loop: while (x_0 <= x1) {
          if (ink[row + x_0 | 0] === 0) {
            x_0 = x_0 + 1 | 0;
            continue $l$loop;
          }
          var e_0 = x_0;
          while ((e_0 + 1 | 0) <= x1 && !(ink[(row + e_0 | 0) + 1 | 0] === 0)) {
            e_0 = e_0 + 1 | 0;
          }
          if (((e_0 - x_0 | 0) + 1 | 0) >= minRun) {
            var inductionVariable_2 = x_0;
            var last_0 = e_0;
            if (inductionVariable_2 <= last_0)
              do {
                var xx = inductionVariable_2;
                inductionVariable_2 = inductionVariable_2 + 1 | 0;
                if (scratch[row + xx | 0] === 1) {
                  scratch[row + xx | 0] = 2;
                }
              }
               while (!(xx === last_0));
          }
          x_0 = e_0 + 1 | 0;
        }
      }
       while (!(y_0 === y1));
    // Inline function 'kotlin.math.roundToInt' call
    var this_2 = 0.15 * sp;
    // Inline function 'kotlin.math.max' call
    var b = roundToInt(this_2);
    var erode = Math.max(2, b);
    var inductionVariable_3 = y0;
    if (inductionVariable_3 <= y1)
      do {
        var y_1 = inductionVariable_3;
        inductionVariable_3 = inductionVariable_3 + 1 | 0;
        var row_0 = imul(y_1, w);
        var inductionVariable_4 = x0;
        if (inductionVariable_4 <= x1)
          $l$loop_0: do {
            var x_1 = inductionVariable_4;
            inductionVariable_4 = inductionVariable_4 + 1 | 0;
            if (!(scratch[row_0 + x_1 | 0] === 2))
              continue $l$loop_0;
            var up = (y_1 - erode | 0) >= y0 && scratch[imul(y_1 - erode | 0, w) + x_1 | 0] >= 2;
            var down = (y_1 + erode | 0) <= y1 && scratch[imul(y_1 + erode | 0, w) + x_1 | 0] >= 2;
            if (up && down) {
              scratch[row_0 + x_1 | 0] = 3;
            }
          }
           while (!(x_1 === x1));
      }
       while (!(y_1 === y1));
    var inductionVariable_5 = y0;
    if (inductionVariable_5 <= y1)
      do {
        var y_2 = inductionVariable_5;
        inductionVariable_5 = inductionVariable_5 + 1 | 0;
        var row_1 = imul(y_2, w);
        var inductionVariable_6 = x0;
        if (inductionVariable_6 <= x1)
          do {
            var x_2 = inductionVariable_6;
            inductionVariable_6 = inductionVariable_6 + 1 | 0;
            scratch[row_1 + x_2 | 0] = scratch[row_1 + x_2 | 0] === 3 ? 2 : 0;
          }
           while (!(x_2 === x1));
      }
       while (!(y_2 === y1));
    clearRegion(visited, w, h, region);
    var cores = labeler.rj(region, visited, true, VOID, NoteheadDetector$detect$lambda(scratch));
    clearRegion(scratch, w, h, region);
    clearRegion(visited, w, h, region);
    var _iterator__ex2g4s = cores.j();
    $l$loop_2: while (_iterator__ex2g4s.k()) {
      var c = _iterator__ex2g4s.l();
      if (c.wi() < sp * 0.25 || c.xi() < sp * 0.25)
        continue $l$loop_2;
      stats.nt_1 = stats.nt_1 + 1 | 0;
      var sink = this.vt_1;
      if (c.wi() > sp * 1.6 || c.xi() > 3.4 * sp) {
        if (sink == null)
          null;
        else
          sink(c.sj(), 'core size w=' + c.wi() / sp + ' h=' + c.xi() / sp);
        continue $l$loop_2;
      }
      // Inline function 'kotlin.math.roundToInt' call
      var this_3 = (c.xi() + sp * 0.25) / sp;
      // Inline function 'kotlin.math.max' call
      var b_0 = roundToInt(this_3);
      var k = Math.max(1, b_0);
      var cx = c.xt();
      // Inline function 'kotlin.math.roundToInt' call
      var tmp$ret$6 = roundToInt(cx);
      var ix = coerceIn(tmp$ret$6, 0, w - 1 | 0);
      var accepted = 0;
      var inductionVariable_7 = 0;
      if (inductionVariable_7 < k)
        do {
          var i = inductionVariable_7;
          inductionVariable_7 = inductionVariable_7 + 1 | 0;
          var cy = c.oi_1 + (i + 0.5) * c.xi() / k;
          // Inline function 'kotlin.math.roundToInt' call
          var tmp$ret$7 = roundToInt(cy);
          var iy = coerceIn(tmp$ret$7, 0, h - 1 | 0);
          var v = bin.st(ix, iy) / sp;
          // Inline function 'kotlin.math.roundToInt' call
          var this_4 = sp * 0.25;
          var d = roundToInt(this_4);
          var tmp11 = noLines.rt(ix, coerceAtLeast(iy - d | 0, 0));
          // Inline function 'kotlin.math.min' call
          var b_1 = noLines.rt(ix, coerceAtMost(iy + d | 0, h - 1 | 0));
          var hr = Math.min(tmp11, b_1) / sp;
          if (v >= 0.8 && v <= k + 1.6 && (0.75 <= hr ? hr <= 2.6 : false)) {
            if (sink == null)
              null;
            else
              sink(c.sj(), null);
            out.e(new NoteheadCandidate(cx, cy, measureFilledExtent(this, bin, noLines, ix, iy, sp), NoteheadKind_FILLED_getInstance()));
            accepted = accepted + 1 | 0;
          } else {
            if (sink == null)
              null;
            else
              sink(c.sj(), 'verify k=' + k + ' i=' + i + ' v=' + v + ' hr=' + hr);
          }
        }
         while (inductionVariable_7 < k);
      if (accepted > 0) {
        stats.ot_1 = stats.ot_1 + 1 | 0;
      }
    }
    var _iterator__ex2g4s_0 = toList(out).j();
    while (_iterator__ex2g4s_0.k()) {
      var hd = _iterator__ex2g4s_0.l();
      // Inline function 'kotlin.math.roundToInt' call
      var this_5 = hd.gi_1;
      var tmp$ret$10 = roundToInt(this_5);
      var probeY = coerceIn(tmp$ret$10, 0, h - 1 | 0);
      var _iterator__ex2g4s_1 = listOf([to(hd.hi_1.bi_1, true), to(hd.hi_1.di_1, false)]).j();
      $l$loop_12: while (_iterator__ex2g4s_1.k()) {
        var _destruct__k2r9zo = _iterator__ex2g4s_1.l();
        var x_3 = _destruct__k2r9zo.ic();
        var down_0 = _destruct__k2r9zo.jc();
        var sx = -1;
        var best = 0;
        var inductionVariable_8 = coerceAtLeast(x_3 - 2 | 0, 0);
        var last_1 = coerceAtMost(x_3 + 2 | 0, w - 1 | 0);
        if (inductionVariable_8 <= last_1)
          do {
            var xx_0 = inductionVariable_8;
            inductionVariable_8 = inductionVariable_8 + 1 | 0;
            var tmp;
            // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
            var x_4 = xx_0;
            if (!(bin.ej_1[imul(probeY, bin.cj_1) + x_4 | 0] === 0)) {
              tmp = bin.st(xx_0, probeY);
            } else {
              tmp = 0;
            }
            var run = tmp;
            if (run > best) {
              best = run;
              sx = xx_0;
            }
          }
           while (!(xx_0 === last_1));
        if (sx < 0 || best < 2.5 * sp)
          continue $l$loop_12;
        var t = probeY;
        $l$loop_4: while (true) {
          var tmp_0;
          if (t > 0) {
            var tmp18 = sx;
            // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
            var y_3 = t - 1 | 0;
            tmp_0 = !(bin.ej_1[imul(y_3, bin.cj_1) + tmp18 | 0] === 0);
          } else {
            tmp_0 = false;
          }
          if (!tmp_0) {
            break $l$loop_4;
          }
          t = t - 1 | 0;
        }
        var b_2 = probeY;
        $l$loop_5: while (true) {
          var tmp_1;
          if (b_2 < (h - 1 | 0)) {
            var tmp21 = sx;
            // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
            var y_4 = b_2 + 1 | 0;
            tmp_1 = !(bin.ej_1[imul(y_4, bin.cj_1) + tmp21 | 0] === 0);
          } else {
            tmp_1 = false;
          }
          if (!tmp_1) {
            break $l$loop_5;
          }
          b_2 = b_2 + 1 | 0;
        }
        if (down_0 && t > hd.hi_1.ci_1 - 1.5 * sp)
          continue $l$loop_12;
        if (!down_0 && b_2 < hd.hi_1.ei_1 + 1.5 * sp)
          continue $l$loop_12;
        var tmp_2;
        if (down_0) {
          tmp_2 = sx + 1 | 0;
        } else {
          // Inline function 'kotlin.math.roundToInt' call
          var this_6 = sx - 1.1 * sp;
          tmp_2 = roundToInt(this_6);
        }
        var bx0 = tmp_2;
        var tmp_3;
        if (down_0) {
          // Inline function 'kotlin.math.roundToInt' call
          var this_7 = sx + 1.1 * sp;
          tmp_3 = roundToInt(this_7);
        } else {
          tmp_3 = sx - 1 | 0;
        }
        var bx1 = tmp_3;
        var tmp_4;
        if (down_0) {
          tmp_4 = t;
        } else {
          // Inline function 'kotlin.math.roundToInt' call
          var this_8 = b_2 - 0.85 * sp;
          tmp_4 = roundToInt(this_8);
        }
        var by0 = tmp_4;
        var tmp_5;
        if (down_0) {
          // Inline function 'kotlin.math.roundToInt' call
          var this_9 = t + 0.85 * sp;
          tmp_5 = roundToInt(this_9);
        } else {
          tmp_5 = b_2;
        }
        var by1 = tmp_5;
        if (bx0 < 0 || bx1 >= w || by0 < 0 || by1 >= h)
          continue $l$loop_12;
        var n = 0;
        var sumX = new Long(0, 0);
        var sumY = new Long(0, 0);
        var inductionVariable_9 = by0;
        if (inductionVariable_9 <= by1)
          do {
            var yy_0 = inductionVariable_9;
            inductionVariable_9 = inductionVariable_9 + 1 | 0;
            var inductionVariable_10 = bx0;
            if (inductionVariable_10 <= bx1)
              do {
                var xx_1 = inductionVariable_10;
                inductionVariable_10 = inductionVariable_10 + 1 | 0;
                var tmp28 = xx_1;
                // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
                var y_5 = yy_0;
                if (!(noLines.ej_1[imul(y_5, noLines.cj_1) + tmp28 | 0] === 0)) {
                  n = n + 1 | 0;
                  sumX = sumX.s1(toLong(xx_1));
                  sumY = sumY.s1(toLong(yy_0));
                }
              }
               while (!(xx_1 === bx1));
          }
           while (!(yy_0 === by1));
        if (n < 0.35 * ((bx1 - bx0 | 0) + 1 | 0) * ((by1 - by0 | 0) + 1 | 0))
          continue $l$loop_12;
        var cx_0 = sumX.f2() / n;
        var cy_0 = sumY.f2() / n;
        var tmp$ret$19;
        $l$block_0: {
          // Inline function 'kotlin.collections.any' call
          var tmp_6;
          if (isInterface(out, Collection)) {
            tmp_6 = out.o();
          } else {
            tmp_6 = false;
          }
          if (tmp_6) {
            tmp$ret$19 = false;
            break $l$block_0;
          }
          var _iterator__ex2g4s_2 = out.j();
          while (_iterator__ex2g4s_2.k()) {
            var element = _iterator__ex2g4s_2.l();
            var tmp_7;
            // Inline function 'kotlin.math.abs' call
            var x_5 = element.fi_1 - cx_0;
            if (Math.abs(x_5) < 0.6 * sp) {
              // Inline function 'kotlin.math.abs' call
              var x_6 = element.gi_1 - cy_0;
              tmp_7 = Math.abs(x_6) < 0.6 * sp;
            } else {
              tmp_7 = false;
            }
            if (tmp_7) {
              tmp$ret$19 = true;
              break $l$block_0;
            }
          }
          tmp$ret$19 = false;
        }
        if (tmp$ret$19)
          continue $l$loop_12;
        // Inline function 'kotlin.math.roundToInt' call
        var icx = roundToInt(cx_0);
        // Inline function 'kotlin.math.roundToInt' call
        var icy = roundToInt(cy_0);
        var run_0 = noLines.rt(icx, icy);
        if (run_0 < 0.65 * sp || run_0 > 1.7 * sp)
          continue $l$loop_12;
        if (noLines.st(icx, icy) < 0.55 * sp)
          continue $l$loop_12;
        out.e(new NoteheadCandidate(cx_0, cy_0, measureFilledExtent(this, bin, noLines, icx, icy, sp), NoteheadKind_FILLED_getInstance()));
      }
    }
    // Inline function 'kotlin.math.roundToInt' call
    var this_10 = sp * 2.5 * sp;
    var maxArea = roundToInt(this_10);
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = labeler.yt(region, visited, false, maxArea, NoteheadDetector$detect$lambda_0(ink));
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s_3 = tmp0.j();
    while (_iterator__ex2g4s_3.k()) {
      var element_0 = _iterator__ex2g4s_3.l();
      var tmp_8;
      if (!element_0.ui_1) {
        // Inline function 'kotlin.math.roundToInt' call
        var this_11 = 0.06 * sp * sp;
        var containsLower = roundToInt(this_11);
        var containsArg = element_0.ri_1;
        tmp_8 = containsLower <= containsArg ? containsArg <= maxArea : false;
      } else {
        tmp_8 = false;
      }
      if (tmp_8) {
        destination.e(element_0);
      }
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_4 = destination.j();
    while (_iterator__ex2g4s_4.k()) {
      var element_1 = _iterator__ex2g4s_4.l();
      if (element_1.wi() >= 0.3 * sp && element_1.wi() <= sp * 1.6 && element_1.xi() >= 0.1 * sp && element_1.xi() <= 0.9 * sp) {
        destination_0.e(element_1);
      }
    }
    var holes = toMutableList(destination_0);
    clearRegion(visited, w, h, region);
    // Inline function 'kotlin.math.roundToInt' call
    var this_12 = staff.kj_1 + 4.0;
    var gapMax = roundToInt(this_12);
    var merged = true;
    while (merged) {
      merged = false;
      var inductionVariable_11 = 0;
      var last_2 = holes.m();
      if (inductionVariable_11 < last_2)
        loop: do {
          var i_0 = inductionVariable_11;
          inductionVariable_11 = inductionVariable_11 + 1 | 0;
          var inductionVariable_12 = i_0 + 1 | 0;
          var last_3 = holes.m();
          if (inductionVariable_12 < last_3)
            $l$loop_16: do {
              var j = inductionVariable_12;
              inductionVariable_12 = inductionVariable_12 + 1 | 0;
              var a = holes.n(i_0);
              var b_3 = holes.n(j);
              var tmp40 = a.wi();
              // Inline function 'kotlin.math.min' call
              var b_4 = b_3.wi();
              var tmp_9 = Math.min(tmp40, b_4);
              var tmp42 = a.wi();
              // Inline function 'kotlin.math.max' call
              var b_5 = b_3.wi();
              if (tmp_9 < Math.max(tmp42, b_5) * 0.6)
                continue $l$loop_16;
              var tmp44 = a.pi_1;
              // Inline function 'kotlin.math.min' call
              var b_6 = b_3.pi_1;
              var tmp_10 = Math.min(tmp44, b_6);
              var tmp46 = a.ni_1;
              // Inline function 'kotlin.math.max' call
              var b_7 = b_3.ni_1;
              var tmp_11 = (tmp_10 - Math.max(tmp46, b_7) | 0) + 1 | 0;
              var tmp48 = a.wi();
              // Inline function 'kotlin.math.min' call
              var b_8 = b_3.wi();
              if (tmp_11 < Math.min(tmp48, b_8) * 0.3)
                continue $l$loop_16;
              var tmp50 = a.oi_1;
              // Inline function 'kotlin.math.max' call
              var b_9 = b_3.oi_1;
              var tmp_12 = Math.max(tmp50, b_9);
              var tmp52 = a.qi_1;
              // Inline function 'kotlin.math.min' call
              var b_10 = b_3.qi_1;
              var gap = (tmp_12 - Math.min(tmp52, b_10) | 0) - 1 | 0;
              if (gap < 0 || gap > gapMax)
                continue $l$loop_16;
              var tmp54 = a.qi_1;
              // Inline function 'kotlin.math.max' call
              var b_11 = b_3.qi_1;
              var tmp_13 = Math.max(tmp54, b_11);
              var tmp56 = a.oi_1;
              // Inline function 'kotlin.math.min' call
              var b_12 = b_3.oi_1;
              if (((tmp_13 - Math.min(tmp56, b_12) | 0) + 1 | 0) > sp * 1.0)
                continue $l$loop_16;
              a.vj(b_3);
              holes.k3(j);
              merged = true;
              break loop;
            }
             while (inductionVariable_12 < last_3);
        }
         while (inductionVariable_11 < last_2);
    }
    var tentative = ArrayList_init_$Create$();
    var besideStem = ArrayList_init_$Create$();
    var _iterator__ex2g4s_5 = holes.j();
    $l$loop_29: while (_iterator__ex2g4s_5.k()) {
      var c_0 = _iterator__ex2g4s_5.l();
      stats.pt_1 = stats.pt_1 + 1 | 0;
      var hw = c_0.wi() / sp;
      var hh = c_0.xi() / sp;
      var sink_0 = this.ut_1;
      if (!(0.4 <= hw ? hw <= 1.5 : false) || !(0.3 <= hh ? hh <= 1.0 : false)) {
        var tmp3_safe_receiver = this.ut_1;
        if (tmp3_safe_receiver == null)
          null;
        else
          tmp3_safe_receiver(c_0.sj(), 'size hw=' + hw + ' hh=' + hh);
        continue $l$loop_29;
      }
      var fill = c_0.ri_1 / imul(c_0.wi(), c_0.xi());
      if (fill > 0.9) {
        if (sink_0 == null)
          null;
        else
          sink_0(c_0.sj(), 'rectangular fill=' + fill);
        continue $l$loop_29;
      }
      // Inline function 'kotlin.math.roundToInt' call
      var this_13 = (c_0.ni_1 + c_0.pi_1 | 0) / 2.0;
      var cxI = roundToInt(this_13);
      // Inline function 'kotlin.math.roundToInt' call
      var this_14 = (c_0.oi_1 + c_0.qi_1 | 0) / 2.0;
      var cyI = roundToInt(this_14);
      var tmp_14 = c_0.ni_1 - 1 | 0;
      // Inline function 'kotlin.math.roundToInt' call
      var this_15 = sp * 1.2;
      var tmp$ret$45 = roundToInt(this_15);
      var l = inkRun(this, noLines, tmp_14, cyI, -1, 0, tmp$ret$45);
      var tmp_15 = c_0.pi_1 + 1 | 0;
      // Inline function 'kotlin.math.roundToInt' call
      var this_16 = sp * 1.2;
      var tmp$ret$46 = roundToInt(this_16);
      var r = inkRun(this, noLines, tmp_15, cyI, 1, 0, tmp$ret$46);
      var ringFromBox = l > 0 && r > 0;
      var tmp_16;
      if (l === 0 || r === 0) {
        // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
        tmp_16 = !!(noLines.ej_1[imul(cyI, noLines.cj_1) + cxI | 0] === 0);
      } else {
        tmp_16 = false;
      }
      if (tmp_16) {
        var xl = cxI;
        $l$loop_19: while (true) {
          var tmp_17;
          if ((xl - 1 | 0) >= c_0.ni_1) {
            // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
            var x_7 = xl - 1 | 0;
            tmp_17 = !!(noLines.ej_1[imul(cyI, noLines.cj_1) + x_7 | 0] === 0);
          } else {
            tmp_17 = false;
          }
          if (!tmp_17) {
            break $l$loop_19;
          }
          xl = xl - 1 | 0;
        }
        var xr = cxI;
        $l$loop_20: while (true) {
          var tmp_18;
          if ((xr + 1 | 0) <= c_0.pi_1) {
            // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
            var x_8 = xr + 1 | 0;
            tmp_18 = !!(noLines.ej_1[imul(cyI, noLines.cj_1) + x_8 | 0] === 0);
          } else {
            tmp_18 = false;
          }
          if (!tmp_18) {
            break $l$loop_20;
          }
          xr = xr + 1 | 0;
        }
        if (((xr - xl | 0) + 1 | 0) <= c_0.wi() * 0.85) {
          if (l === 0) {
            var tmp_19 = xl - 1 | 0;
            // Inline function 'kotlin.math.roundToInt' call
            var this_17 = sp * 1.2;
            var tmp$ret$50 = roundToInt(this_17);
            l = inkRun(this, noLines, tmp_19, cyI, -1, 0, tmp$ret$50);
          }
          if (r === 0) {
            var tmp_20 = xr + 1 | 0;
            // Inline function 'kotlin.math.roundToInt' call
            var this_18 = sp * 1.2;
            var tmp$ret$51 = roundToInt(this_18);
            r = inkRun(this, noLines, tmp_20, cyI, 1, 0, tmp$ret$51);
          }
        }
      }
      var tmp_21 = c_0.oi_1 - 1 | 0;
      // Inline function 'kotlin.math.roundToInt' call
      var this_19 = sp * 1.5;
      var tmp$ret$52 = roundToInt(this_19);
      var t_0 = inkRun(this, bin, cxI, tmp_21, 0, -1, tmp$ret$52);
      var tmp_22 = c_0.qi_1 + 1 | 0;
      // Inline function 'kotlin.math.roundToInt' call
      var this_20 = sp * 1.5;
      var tmp$ret$53 = roundToInt(this_20);
      var b_13 = inkRun(this, bin, cxI, tmp_22, 0, 1, tmp$ret$53);
      if (l < 1 || r < 1 || l > sp * 1.0 || r > sp * 1.0) {
        if (sink_0 == null)
          null;
        else
          sink_0(c_0.sj(), 'ring lr l=' + l / sp + ' r=' + r / sp);
        continue $l$loop_29;
      }
      if (t_0 < 1 || b_13 < 1 || t_0 > sp * 1.3 || b_13 > sp * 1.3) {
        if (sink_0 == null)
          null;
        else
          sink_0(c_0.sj(), 'ring tb t=' + t_0 / sp + ' b=' + b_13 / sp);
        continue $l$loop_29;
      }
      if (detect$inFilledHead(out, c_0.pi_1 + 1 | 0, cyI) || detect$inFilledHead(out, c_0.ni_1 - 1 | 0, cyI)) {
        if (sink_0 == null)
          null;
        else
          sink_0(c_0.sj(), 'beside filled head');
        continue $l$loop_29;
      }
      var leftTall = detect$strokeAt(w, bin, sp, h, ink, out, c_0, cyI, c_0.ni_1 - 1 | 0) || detect$strokeAt(w, bin, sp, h, ink, out, c_0, cyI, c_0.ni_1 - 2 | 0);
      var rightTall = detect$strokeAt(w, bin, sp, h, ink, out, c_0, cyI, c_0.pi_1 + 1 | 0) || detect$strokeAt(w, bin, sp, h, ink, out, c_0, cyI, c_0.pi_1 + 2 | 0);
      if (leftTall && rightTall) {
        if (sink_0 == null)
          null;
        else
          sink_0(c_0.sj(), 'bounded by strokes');
        continue $l$loop_29;
      }
      if (detect$whiteRun(h, ink, w, c_0, cxI, c_0.oi_1) >= c_0.wi() * 0.85 || detect$whiteRun(h, ink, w, c_0, cxI, c_0.qi_1) >= c_0.wi() * 0.85) {
        if (sink_0 == null)
          null;
        else
          sink_0(c_0.sj(), 'no taper');
        continue $l$loop_29;
      }
      if (!detect$ledgerFor(staff, sp, h, bin, cyI, cxI)) {
        if (sink_0 == null)
          null;
        else
          sink_0(c_0.sj(), 'no ledger');
        continue $l$loop_29;
      }
      var beamAbove = noLines.rt(cxI, coerceAtLeast(c_0.oi_1 - 1 | 0, 0)) > sp * 2.6;
      var beamBelow = noLines.rt(cxI, coerceAtMost(c_0.qi_1 + 1 | 0, h - 1 | 0)) > sp * 2.6;
      if (beamAbove || beamBelow) {
        if (sink_0 == null)
          null;
        else
          sink_0(c_0.sj(), 'bounded by beam');
        continue $l$loop_29;
      }
      var tmp76 = t_0;
      // Inline function 'kotlin.math.roundToInt' call
      var this_21 = sp * 0.12;
      // Inline function 'kotlin.math.min' call
      var b_14 = roundToInt(this_21);
      t_0 = Math.min(tmp76, b_14);
      var tmp79 = b_13;
      // Inline function 'kotlin.math.roundToInt' call
      var this_22 = sp * 0.12;
      // Inline function 'kotlin.math.min' call
      var b_15 = roundToInt(this_22);
      b_13 = Math.min(tmp79, b_15);
      var ow = ((c_0.wi() + l | 0) + r | 0) / sp;
      var oh = ((c_0.xi() + t_0 | 0) + b_13 | 0) / sp;
      if (!(0.9 <= ow ? ow <= 2.3 : false) || !(0.7 <= oh ? oh <= 1.35 : false)) {
        if (sink_0 == null)
          null;
        else
          sink_0(c_0.sj(), 'outer w=' + ow + ' h=' + oh);
        continue $l$loop_29;
      }
      var wide = hh <= 0.8 && hw / hh >= 1.15;
      var thinSides = (l + r | 0) <= 0.32 * sp;
      var wideThin = hh <= 0.92 && hw / hh >= 1.25 && thinSides;
      var okHole = (wide || wideThin) && ow / oh >= 1.05;
      var okRing = l >= sp * 0.25 && r >= sp * 0.25 && ow / oh >= 1.2;
      var lineSlack = staff.kj_1 / 2.0 + 1.5;
      var tmp_23;
      var tmp_24;
      var tmp_25;
      var tmp_26;
      var tmp_27;
      var tmp_28;
      var tmp_29;
      var tmp_30;
      var tmp81 = staff.hj_1;
      var tmp$ret$60;
      $l$block_1: {
        // Inline function 'kotlin.collections.any' call
        var inductionVariable_13 = 0;
        var last_4 = tmp81.length;
        while (inductionVariable_13 < last_4) {
          var element_2 = tmp81[inductionVariable_13];
          inductionVariable_13 = inductionVariable_13 + 1 | 0;
          // Inline function 'kotlin.math.abs' call
          var x_9 = (c_0.oi_1 - 1 | 0) - element_2;
          if (Math.abs(x_9) <= lineSlack) {
            tmp$ret$60 = true;
            break $l$block_1;
          }
        }
        tmp$ret$60 = false;
      }
      if (tmp$ret$60) {
        var tmp83 = staff.hj_1;
        var tmp$ret$63;
        $l$block_2: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable_14 = 0;
          var last_5 = tmp83.length;
          while (inductionVariable_14 < last_5) {
            var element_3 = tmp83[inductionVariable_14];
            inductionVariable_14 = inductionVariable_14 + 1 | 0;
            // Inline function 'kotlin.math.abs' call
            var x_10 = (c_0.qi_1 + 1 | 0) - element_3;
            if (Math.abs(x_10) <= lineSlack) {
              tmp$ret$63 = true;
              break $l$block_2;
            }
          }
          tmp$ret$63 = false;
        }
        tmp_30 = tmp$ret$63;
      } else {
        tmp_30 = false;
      }
      if (tmp_30) {
        tmp_29 = hw / hh >= 1.0;
      } else {
        tmp_29 = false;
      }
      if (tmp_29) {
        tmp_28 = hw <= 1.0;
      } else {
        tmp_28 = false;
      }
      if (tmp_28) {
        tmp_27 = ow / oh >= 1.05;
      } else {
        tmp_27 = false;
      }
      if (tmp_27) {
        tmp_26 = fill <= 0.8;
      } else {
        tmp_26 = false;
      }
      if (tmp_26) {
        var tmp_31 = detect$widestWhite(ink, w, c_0, (c_0.oi_1 + c_0.qi_1 | 0) / 2 | 0);
        var tmp85 = detect$widestWhite(ink, w, c_0, c_0.oi_1);
        // Inline function 'kotlin.math.max' call
        var b_16 = detect$widestWhite(ink, w, c_0, c_0.qi_1);
        tmp_25 = tmp_31 >= Math.max(tmp85, b_16);
      } else {
        tmp_25 = false;
      }
      if (tmp_25) {
        tmp_24 = !detect$passesBy(w, bin, sp, h, c_0, c_0.ni_1 - l | 0, cyI);
      } else {
        tmp_24 = false;
      }
      if (tmp_24) {
        tmp_23 = !detect$passesBy(w, bin, sp, h, c_0, c_0.pi_1 + r | 0, cyI);
      } else {
        tmp_23 = false;
      }
      var inSpace = tmp_23;
      if (!okHole && !okRing && !inSpace) {
        if (sink_0 == null)
          null;
        else
          sink_0(c_0.sj(), 'aspect hw=' + hw + ' hh=' + hh + ' w=' + ow + ' h=' + oh);
        continue $l$loop_29;
      }
      if (sink_0 == null)
        null;
      else
        sink_0(c_0.sj(), this.tt_1 ? 'ACCEPT hole=' + okHole + ' ring=' + okRing + ' space=' + inSpace + ' l=' + l + ' r=' + r + ' hw=' + hw + ' hh=' + hh : null);
      var tmp_32 = c_0.ni_1;
      var tmp88 = l;
      // Inline function 'kotlin.math.roundToInt' call
      var this_23 = sp * 0.35;
      // Inline function 'kotlin.math.min' call
      var b_17 = roundToInt(this_23);
      var tmp_33 = tmp_32 - Math.min(tmp88, b_17) | 0;
      var tmp_34 = c_0.oi_1 - t_0 | 0;
      var tmp_35 = c_0.pi_1;
      var tmp91 = r;
      // Inline function 'kotlin.math.roundToInt' call
      var this_24 = sp * 0.35;
      // Inline function 'kotlin.math.min' call
      var b_18 = roundToInt(this_24);
      var tmp$ret$68 = Math.min(tmp91, b_18);
      var rect = new IntRect(tmp_33, tmp_34, tmp_35 + tmp$ret$68 | 0, c_0.qi_1 + b_13 | 0);
      var fcx = (c_0.ni_1 + c_0.pi_1 | 0) / 2.0;
      var fcy = (c_0.oi_1 + c_0.qi_1 | 0) / 2.0;
      var tmp$ret$69;
      $l$block_4: {
        // Inline function 'kotlin.collections.none' call
        var tmp_36;
        if (isInterface(out, Collection)) {
          tmp_36 = out.o();
        } else {
          tmp_36 = false;
        }
        if (tmp_36) {
          tmp$ret$69 = true;
          break $l$block_4;
        }
        var _iterator__ex2g4s_6 = out.j();
        while (_iterator__ex2g4s_6.k()) {
          var element_4 = _iterator__ex2g4s_6.l();
          var tmp_37;
          // Inline function 'kotlin.math.abs' call
          var x_11 = element_4.fi_1 - fcx;
          if (Math.abs(x_11) < sp * 0.5) {
            // Inline function 'kotlin.math.abs' call
            var x_12 = element_4.gi_1 - fcy;
            tmp_37 = Math.abs(x_12) < sp * 0.5;
          } else {
            tmp_37 = false;
          }
          if (tmp_37) {
            tmp$ret$69 = false;
            break $l$block_4;
          }
        }
        tmp$ret$69 = true;
      }
      if (tmp$ret$69) {
        stats.qt_1 = stats.qt_1 + 1 | 0;
        var head = new NoteheadCandidate(fcx, fcy, rect, NoteheadKind_HOLLOW_getInstance());
        out.e(head);
        if (!okHole && !okRing || !ringFromBox) {
          tentative.e(head);
          if (detect$passesBy(w, bin, sp, h, c_0, c_0.ni_1 - l | 0, cyI) || detect$passesBy(w, bin, sp, h, c_0, c_0.pi_1 + r | 0, cyI)) {
            besideStem.e(head);
          }
        }
      }
    }
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!tentative.o()) {
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination_1 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_7 = tentative.j();
      while (_iterator__ex2g4s_7.k()) {
        var element_5 = _iterator__ex2g4s_7.l();
        if (besideStem.z(element_5)) {
          destination_1.e(element_5);
        }
      }
      var tmp_38 = destination_1;
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination_2 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_8 = tentative.j();
      while (_iterator__ex2g4s_8.k()) {
        var element_6 = _iterator__ex2g4s_8.l();
        var tmp$ret$77;
        $l$block_6: {
          // Inline function 'kotlin.collections.any' call
          var tmp_39;
          if (isInterface(out, Collection)) {
            tmp_39 = out.o();
          } else {
            tmp_39 = false;
          }
          if (tmp_39) {
            tmp$ret$77 = false;
            break $l$block_6;
          }
          var _iterator__ex2g4s_9 = out.j();
          while (_iterator__ex2g4s_9.k()) {
            var element_7 = _iterator__ex2g4s_9.l();
            var tmp_40;
            var tmp_41;
            var tmp_42;
            if (!(element_7 === element_6)) {
              // Inline function 'kotlin.math.abs' call
              var x_13 = element_7.gi_1 - element_6.gi_1;
              tmp_42 = Math.abs(x_13) < 0.3 * sp;
            } else {
              tmp_42 = false;
            }
            if (tmp_42) {
              // Inline function 'kotlin.math.abs' call
              var x_14 = element_7.fi_1 - element_6.fi_1;
              tmp_41 = Math.abs(x_14) < 1.3 * sp;
            } else {
              tmp_41 = false;
            }
            if (tmp_41) {
              tmp_40 = !tentative.z(element_7) || element_7.fi_1 > element_6.fi_1;
            } else {
              tmp_40 = false;
            }
            if (tmp_40) {
              tmp$ret$77 = true;
              break $l$block_6;
            }
          }
          tmp$ret$77 = false;
        }
        if (tmp$ret$77) {
          destination_2.e(element_6);
        }
      }
      var drop = plus(tmp_38, destination_2);
      removeAll(out, NoteheadDetector$detect$lambda_1(drop));
    }
    var tmp_43 = NoteheadDetector$detect$lambda_2;
    return sortedWith(out, compareBy([tmp_43, NoteheadDetector$detect$lambda_3]));
  };
  var NoteheadDetector_instance;
  function NoteheadDetector_getInstance() {
    return NoteheadDetector_instance;
  }
  function StaffWork(candidates, barlines) {
    this.zt_1 = candidates;
    this.au_1 = barlines;
  }
  function digitShaped($this, noLines, g, x0, x1) {
    var w = noLines.cj_1;
    var h = noLines.dj_1;
    return digitShaped$wideRows(h, x0, x1, w, noLines, g.hj_1[0], g.hj_1[2]) && digitShaped$wideRows(h, x0, x1, w, noLines, g.hj_1[2], g.hj_1[4]);
  }
  function commonTime($this, noLines, g, rects) {
    var tmp0_elvis_lhs = singleOrNull(rects);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var c = tmp;
    var sp = g.nj();
    var right = c.di_1;
    var gap = 0;
    while (((right + gap | 0) + 1 | 0) < noLines.cj_1 && (((right + gap | 0) + 1 | 0) - c.di_1 | 0) <= sp && gap <= 0.35 * sp) {
      var x = (right + gap | 0) + 1 | 0;
      var tmp0 = numberRangeToNumber(c.ci_1, c.ei_1);
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.o();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var inductionVariable = tmp0.ae_1;
        var last = tmp0.be_1;
        if (inductionVariable <= last)
          do {
            var element = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var y = element;
            var tmp_1;
            if (0 <= y ? y < noLines.dj_1 : false) {
              // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
              tmp_1 = !(noLines.ej_1[imul(y, noLines.cj_1) + x | 0] === 0);
            } else {
              tmp_1 = false;
            }
            if (tmp_1) {
              tmp$ret$0 = true;
              break $l$block_0;
            }
          }
           while (!(element === last));
        tmp$ret$0 = false;
      }
      if (tmp$ret$0) {
        right = x;
        gap = 0;
      } else {
        gap = gap + 1 | 0;
      }
    }
    var r = new IntRect(c.bi_1, c.ci_1, right, c.ei_1);
    var w = (r.di_1 - r.bi_1 | 0) + 1 | 0;
    var h = (r.ei_1 - r.ci_1 | 0) + 1 | 0;
    if (h < 1.6 * sp || h > 2.6 * sp || w < 0.7 * sp || w > 2.0 * sp)
      return false;
    // Inline function 'kotlin.math.abs' call
    var x_0 = (r.ci_1 + r.ei_1 | 0) / 2.0 - g.jq();
    if (Math.abs(x_0) > 0.5 * sp)
      return false;
    var mid = (r.ci_1 + r.ei_1 | 0) / 2 | 0;
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = 0.06 * h;
    var tmp_2 = mid - roundToInt(this_0) | 0;
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = 0.06 * h;
    var tmp$ret$5 = roundToInt(this_1);
    var tmp5 = numberRangeToNumber(tmp_2, mid + tmp$ret$5 | 0);
    var tmp$ret$6;
    $l$block_2: {
      // Inline function 'kotlin.collections.all' call
      var tmp_3;
      if (isInterface(tmp5, Collection)) {
        tmp_3 = tmp5.o();
      } else {
        tmp_3 = false;
      }
      if (tmp_3) {
        tmp$ret$6 = true;
        break $l$block_2;
      }
      var inductionVariable_0 = tmp5.ae_1;
      var last_0 = tmp5.be_1;
      if (inductionVariable_0 <= last_0)
        do {
          var element_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var y_0 = element_0;
          var s = commonTime$span(noLines, r, y_0);
          if (!(!(s == null) && s.hc_1 < r.bi_1 + 0.6 * w)) {
            tmp$ret$6 = false;
            break $l$block_2;
          }
        }
         while (!(element_0 === last_0));
      tmp$ret$6 = true;
    }
    var open = tmp$ret$6;
    var tmp_4;
    var tmp_5;
    if (open) {
      // Inline function 'kotlin.math.roundToInt' call
      var this_2 = 0.12 * h;
      var tmp$ret$8 = roundToInt(this_2);
      tmp_5 = commonTime$closed(w, noLines, r, r.ci_1 + tmp$ret$8 | 0);
    } else {
      tmp_5 = false;
    }
    if (tmp_5) {
      // Inline function 'kotlin.math.roundToInt' call
      var this_3 = 0.12 * h;
      var tmp$ret$9 = roundToInt(this_3);
      tmp_4 = commonTime$closed(w, noLines, r, r.ei_1 - tmp$ret$9 | 0);
    } else {
      tmp_4 = false;
    }
    return tmp_4;
  }
  function midStaffTimeSignatures($this, noLines, g, headerEndX, barlines, visited, labeler) {
    var sp = g.nj();
    var w = noLines.cj_1;
    var h = noLines.dj_1;
    var out = ArrayList_init_$Create$();
    var _iterator__ex2g4s = barlines.j();
    $l$loop_1: while (_iterator__ex2g4s.k()) {
      var b = _iterator__ex2g4s.l();
      if (b > g.jj_1 - 2.0 * sp || b < headerEndX)
        continue $l$loop_1;
      // Inline function 'kotlin.math.roundToInt' call
      var this_0 = b + 0.15 * sp;
      var tmp$ret$0 = roundToInt(this_0);
      var tmp = coerceIn(tmp$ret$0, 0, w - 1 | 0);
      // Inline function 'kotlin.math.roundToInt' call
      var this_1 = g.rk() - 1.5 * sp;
      var tmp$ret$1 = roundToInt(this_1);
      var tmp_0 = coerceIn(tmp$ret$1, 0, h - 1 | 0);
      // Inline function 'kotlin.math.roundToInt' call
      var this_2 = b + 3.4 * sp;
      var tmp$ret$2 = roundToInt(this_2);
      var tmp_1 = coerceIn(tmp$ret$2, 0, w - 1 | 0);
      // Inline function 'kotlin.math.roundToInt' call
      var this_3 = g.sk() + 1.5 * sp;
      var tmp$ret$3 = roundToInt(this_3);
      var region = new IntRect(tmp, tmp_0, tmp_1, coerceIn(tmp$ret$3, 0, h - 1 | 0));
      if (region.di_1 <= region.bi_1)
        continue $l$loop_1;
      clearRegion(visited, w, h, region);
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = labeler.rj(region, visited, true, VOID, OmrEngine$midStaffTimeSignatures$lambda(noLines));
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s_0 = tmp0.j();
      while (_iterator__ex2g4s_0.k()) {
        var element = _iterator__ex2g4s_0.l();
        if (element.wi() >= 0.25 * sp || element.xi() >= 0.5 * sp) {
          destination.e(element);
        }
      }
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination_0 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_1 = destination.j();
      while (_iterator__ex2g4s_1.k()) {
        var element_0 = _iterator__ex2g4s_1.l();
        if (!(element_0.wi() < 0.45 * sp && element_0.xi() >= 3.4 * sp)) {
          destination_0.e(element_0);
        }
      }
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination_1 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_2 = destination_0.j();
      while (_iterator__ex2g4s_2.k()) {
        var element_1 = _iterator__ex2g4s_2.l();
        if (element_1.qi_1 >= g.rk() + 0.2 * sp && element_1.oi_1 <= g.sk() - 0.2 * sp) {
          destination_1.e(element_1);
        }
      }
      var comps = destination_1;
      clearRegion(visited, w, h, region);
      var tmp0_safe_receiver = Companion_instance_8.du_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        var tmp_2 = 'bar ' + b + ': ';
        tmp0_safe_receiver(tmp_2 + joinToString(comps, VOID, VOID, VOID, VOID, VOID, OmrEngine$midStaffTimeSignatures$lambda_0) + (' lines ' + toString_0(toList_0(g.hj_1))));
      }
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination_2 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_3 = comps.j();
      while (_iterator__ex2g4s_3.k()) {
        var element_2 = _iterator__ex2g4s_3.l();
        if (element_2.ni_1 - b < 1.8 * sp) {
          destination_2.e(element_2);
        }
      }
      var tmp$ret$16;
      $l$block_0: {
        // Inline function 'kotlin.collections.minByOrNull' call
        var iterator = destination_2.j();
        if (!iterator.k()) {
          tmp$ret$16 = null;
          break $l$block_0;
        }
        var minElem = iterator.l();
        if (!iterator.k()) {
          tmp$ret$16 = minElem;
          break $l$block_0;
        }
        var minValue = minElem.ni_1;
        do {
          var e = iterator.l();
          var v = e.ni_1;
          if (compareTo(minValue, v) > 0) {
            minElem = e;
            minValue = v;
          }
        }
         while (iterator.k());
        tmp$ret$16 = minElem;
      }
      var tmp1_elvis_lhs = tmp$ret$16;
      var tmp_3;
      if (tmp1_elvis_lhs == null) {
        continue $l$loop_1;
      } else {
        tmp_3 = tmp1_elvis_lhs;
      }
      var first = tmp_3;
      var x0 = first.ni_1;
      var x1 = first.pi_1;
      var grew = true;
      var group = ArrayList_init_$Create$();
      while (grew) {
        grew = false;
        var _iterator__ex2g4s_4 = comps.j();
        while (_iterator__ex2g4s_4.k()) {
          var c = _iterator__ex2g4s_4.l();
          if (!group.z(c) && c.ni_1 <= x1 + 0.2 * sp && c.pi_1 >= x0 - 0.2 * sp) {
            group.e(c);
            var tmp15 = x0;
            // Inline function 'kotlin.math.min' call
            var b_0 = c.ni_1;
            x0 = Math.min(tmp15, b_0);
            var tmp17 = x1;
            // Inline function 'kotlin.math.max' call
            var b_1 = c.pi_1;
            x1 = Math.max(tmp17, b_1);
            grew = true;
          }
        }
      }
      // Inline function 'kotlin.collections.minOf' call
      var iterator_0 = group.j();
      if (!iterator_0.k())
        throw NoSuchElementException_init_$Create$();
      var minValue_0 = iterator_0.l().oi_1;
      while (iterator_0.k()) {
        var v_0 = iterator_0.l().oi_1;
        if (compareTo(minValue_0, v_0) > 0) {
          minValue_0 = v_0;
        }
      }
      var y0 = minValue_0;
      // Inline function 'kotlin.collections.maxOf' call
      var iterator_1 = group.j();
      if (!iterator_1.k())
        throw NoSuchElementException_init_$Create$();
      var maxValue = iterator_1.l().qi_1;
      while (iterator_1.k()) {
        var v_1 = iterator_1.l().qi_1;
        if (compareTo(maxValue, v_1) < 0) {
          maxValue = v_1;
        }
      }
      var y1 = maxValue;
      var inside = y0 >= g.rk() - 0.5 * sp && y1 <= g.sk() + 0.5 * sp;
      var spans = y0 <= g.rk() + 0.6 * sp && y1 >= g.sk() - 0.6 * sp;
      var containsArg = ((x1 - x0 | 0) + 1 | 0) / sp;
      var sized = 0.7 <= containsArg ? containsArg <= 3.2 : false;
      var tmp$ret$27;
      $l$block_2: {
        // Inline function 'kotlin.collections.any' call
        var tmp_4;
        if (isInterface(group, Collection)) {
          tmp_4 = group.o();
        } else {
          tmp_4 = false;
        }
        if (tmp_4) {
          tmp$ret$27 = false;
          break $l$block_2;
        }
        var _iterator__ex2g4s_5 = group.j();
        while (_iterator__ex2g4s_5.k()) {
          var element_3 = _iterator__ex2g4s_5.l();
          var containsArg_0 = element_3.xi() / sp;
          if (1.3 <= containsArg_0 ? containsArg_0 <= 4.6 : false) {
            tmp$ret$27 = true;
            break $l$block_2;
          }
        }
        tmp$ret$27 = false;
      }
      var digitSized = tmp$ret$27;
      var shaped = digitShaped($this, noLines, g, x0, x1);
      if (inside && spans && sized && digitSized && shaped && group.m() <= 8) {
        out.e(new IntRect(x0, y0, x1, y1));
      }
    }
    return out;
  }
  function stemOf($this, img, r, sp, line) {
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = 1.4 * sp;
    var need = roundToInt(this_0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = line + 2.0;
    var gapTol = roundToInt(this_1);
    // Inline function 'kotlin.math.roundToInt' call
    var this_2 = r.wi() * 0.28;
    // Inline function 'kotlin.math.max' call
    var b = roundToInt(this_2);
    var inside = Math.max(2, b);
    // Inline function 'kotlin.math.roundToInt' call
    var this_3 = r.wi() * 0.16;
    // Inline function 'kotlin.math.max' call
    var b_0 = roundToInt(this_3);
    var outside = Math.max(2, b_0);
    var up = false;
    var inductionVariable = r.di_1 - inside | 0;
    var last = r.di_1 + outside | 0;
    if (inductionVariable <= last)
      $l$loop: do {
        var x = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (stemOf$run(img, need, gapTol, x, r.ci_1 - 1 | 0, -1) >= need) {
          up = true;
          break $l$loop;
        }
      }
       while (!(x === last));
    var down = false;
    var inductionVariable_0 = r.bi_1 - outside | 0;
    var last_0 = r.bi_1 + inside | 0;
    if (inductionVariable_0 <= last_0)
      $l$loop_0: do {
        var x_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (stemOf$run(img, need, gapTol, x_0, r.ei_1 + 1 | 0, 1) >= need) {
          down = true;
          break $l$loop_0;
        }
      }
       while (!(x_0 === last_0));
    return up && down ? 2 : up ? 1 : down ? -1 : 0;
  }
  function eraseHeadsAndStems($this, src, staves, heads) {
    var out = src.wj();
    var w = out.cj_1;
    var h = out.dj_1;
    var iterator = heads.j();
    var index = 0;
    while (iterator.k()) {
      var si = index;
      index = index + 1 | 0;
      var list = iterator.l();
      var sp = staves.n(si).nj();
      // Inline function 'kotlin.math.roundToInt' call
      var this_0 = 1.5 * sp;
      var minStem = roundToInt(this_0);
      var _iterator__ex2g4s = list.j();
      while (_iterator__ex2g4s.k()) {
        var c = _iterator__ex2g4s.l();
        var r = c.hi_1;
        var x0 = coerceAtLeast(r.bi_1 - 1 | 0, 0);
        var x1 = coerceAtMost(r.di_1 + 1 | 0, w - 1 | 0);
        var y0 = coerceAtLeast(r.ci_1 - 1 | 0, 0);
        var y1 = coerceAtMost(r.ei_1 + 1 | 0, h - 1 | 0);
        // Inline function 'kotlin.math.roundToInt' call
        var this_1 = 0.15 * sp;
        // Inline function 'kotlin.math.max' call
        var b = roundToInt(this_1);
        var upReach = Math.max(2, b);
        var inductionVariable = coerceAtLeast(r.bi_1, 0);
        var last = coerceAtMost(r.di_1 + upReach | 0, w - 1 | 0);
        if (inductionVariable <= last)
          do {
            var x = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            // Inline function 'kotlin.intArrayOf' call
            var indexedObject = new Int32Array([y0 - 1 | 0, y1 + 1 | 0]);
            var inductionVariable_0 = 0;
            var last_0 = indexedObject.length;
            $l$loop_1: while (inductionVariable_0 < last_0) {
              var yProbe = indexedObject[inductionVariable_0];
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              if (x > r.di_1 && !(yProbe === (y0 - 1 | 0)))
                continue $l$loop_1;
              var tmp;
              if (!(0 <= yProbe ? yProbe < h : false)) {
                tmp = true;
              } else {
                // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
                var x_0 = x;
                tmp = !!(src.ej_1[imul(yProbe, src.cj_1) + x_0 | 0] === 0);
              }
              if (tmp)
                continue $l$loop_1;
              if (src.st(x, yProbe) < minStem)
                continue $l$loop_1;
              var t = yProbe;
              $l$loop_2: while (true) {
                var tmp_0;
                if (t > 0) {
                  var tmp9 = x;
                  // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
                  var y = t - 1 | 0;
                  tmp_0 = !(src.ej_1[imul(y, src.cj_1) + tmp9 | 0] === 0);
                } else {
                  tmp_0 = false;
                }
                if (!tmp_0) {
                  break $l$loop_2;
                }
                t = t - 1 | 0;
              }
              var b_0 = yProbe;
              $l$loop_3: while (true) {
                var tmp_1;
                if (b_0 < (h - 1 | 0)) {
                  var tmp12 = x;
                  // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
                  var y_0 = b_0 + 1 | 0;
                  tmp_1 = !(src.ej_1[imul(y_0, src.cj_1) + tmp12 | 0] === 0);
                } else {
                  tmp_1 = false;
                }
                if (!tmp_1) {
                  break $l$loop_3;
                }
                b_0 = b_0 + 1 | 0;
              }
              var inductionVariable_1 = t;
              var last_1 = b_0;
              if (inductionVariable_1 <= last_1)
                do {
                  var y_1 = inductionVariable_1;
                  inductionVariable_1 = inductionVariable_1 + 1 | 0;
                  out.ej_1[imul(y_1, w) + x | 0] = 0;
                }
                 while (!(y_1 === last_1));
              if (yProbe === (y0 - 1 | 0)) {
                eraseFlag($this, src, out, x, t, sp, true);
              } else {
                eraseFlag($this, src, out, x, b_0, sp, false);
              }
            }
          }
           while (!(x === last));
        // Inline function 'kotlin.math.roundToInt' call
        var this_2 = staves.n(si).kj_1 + 3.0;
        var thin = roundToInt(this_2);
        // Inline function 'kotlin.math.roundToInt' call
        var reach = roundToInt(sp);
        var inductionVariable_2 = y0;
        if (inductionVariable_2 <= y1)
          do {
            var y_2 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var x_1 = x0 - 1 | 0;
            $l$loop_4: while (true) {
              var tmp_2;
              var tmp_3;
              if (x_1 >= 0 && (x0 - x_1 | 0) <= reach) {
                var tmp17 = x_1;
                // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
                var y_3 = y_2;
                tmp_3 = !(src.ej_1[imul(y_3, src.cj_1) + tmp17 | 0] === 0);
              } else {
                tmp_3 = false;
              }
              if (tmp_3) {
                tmp_2 = src.st(x_1, y_2) <= thin;
              } else {
                tmp_2 = false;
              }
              if (!tmp_2) {
                break $l$loop_4;
              }
              out.ej_1[imul(y_2, w) + x_1 | 0] = 0;
              x_1 = x_1 - 1 | 0;
            }
            x_1 = x1 + 1 | 0;
            $l$loop_5: while (true) {
              var tmp_4;
              var tmp_5;
              if (x_1 < w && (x_1 - x1 | 0) <= reach) {
                var tmp20 = x_1;
                // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
                var y_4 = y_2;
                tmp_5 = !(src.ej_1[imul(y_4, src.cj_1) + tmp20 | 0] === 0);
              } else {
                tmp_5 = false;
              }
              if (tmp_5) {
                tmp_4 = src.st(x_1, y_2) <= thin;
              } else {
                tmp_4 = false;
              }
              if (!tmp_4) {
                break $l$loop_5;
              }
              out.ej_1[imul(y_2, w) + x_1 | 0] = 0;
              x_1 = x_1 + 1 | 0;
            }
          }
           while (!(y_2 === y1));
        if (c.ii_1.equals(NoteheadKind_HOLLOW_getInstance())) {
          // Inline function 'kotlin.math.roundToInt' call
          var this_3 = 0.4 * sp;
          var ring = roundToInt(this_3);
          var inductionVariable_3 = y0;
          if (inductionVariable_3 <= y1)
            do {
              var y_5 = inductionVariable_3;
              inductionVariable_3 = inductionVariable_3 + 1 | 0;
              var x_2 = x0 - 1 | 0;
              $l$loop_6: while (true) {
                var tmp_6;
                if (x_2 >= 0 && (x0 - x_2 | 0) <= ring) {
                  var tmp24 = x_2;
                  // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
                  var y_6 = y_5;
                  tmp_6 = !(src.ej_1[imul(y_6, src.cj_1) + tmp24 | 0] === 0);
                } else {
                  tmp_6 = false;
                }
                if (!tmp_6) {
                  break $l$loop_6;
                }
                out.ej_1[imul(y_5, w) + x_2 | 0] = 0;
                x_2 = x_2 - 1 | 0;
              }
              x_2 = x1 + 1 | 0;
              $l$loop_7: while (true) {
                var tmp_7;
                if (x_2 < w && (x_2 - x1 | 0) <= ring) {
                  var tmp27 = x_2;
                  // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
                  var y_7 = y_5;
                  tmp_7 = !(src.ej_1[imul(y_7, src.cj_1) + tmp27 | 0] === 0);
                } else {
                  tmp_7 = false;
                }
                if (!tmp_7) {
                  break $l$loop_7;
                }
                out.ej_1[imul(y_5, w) + x_2 | 0] = 0;
                x_2 = x_2 + 1 | 0;
              }
            }
             while (!(y_5 === y1));
        }
        var inductionVariable_4 = y0;
        if (inductionVariable_4 <= y1)
          do {
            var y_8 = inductionVariable_4;
            inductionVariable_4 = inductionVariable_4 + 1 | 0;
            fill(out.ej_1, 0, imul(y_8, w) + x0 | 0, (imul(y_8, w) + x1 | 0) + 1 | 0);
          }
           while (!(y_8 === y1));
      }
    }
    return out;
  }
  function eraseFlag($this, src, out, x, endY, sp, down) {
    var w = src.cj_1;
    var h = src.dj_1;
    var bx0 = coerceAtLeast(x - 1 | 0, 0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = 1.2 * sp;
    var tmp$ret$0 = roundToInt(this_0);
    var bx1 = coerceAtMost(x + tmp$ret$0 | 0, w - 1 | 0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = 3.0 * sp;
    var reach = roundToInt(this_1);
    var by0 = coerceAtLeast(down ? endY : endY - reach | 0, 0);
    var by1 = coerceAtMost(down ? endY + reach | 0 : endY, h - 1 | 0);
    var stack = ArrayList_init_$Create$();
    var inductionVariable = -1;
    if (inductionVariable <= 1)
      do {
        var dx = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var sx = x + dx | 0;
        var tmp;
        if (bx0 <= sx ? sx <= bx1 : false) {
          // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
          tmp = !(src.ej_1[imul(endY, src.cj_1) + sx | 0] === 0);
        } else {
          tmp = false;
        }
        if (tmp) {
          stack.e(imul(endY, w) + sx | 0);
        }
      }
       while (inductionVariable <= 1);
    var seen = HashSet_init_$Create$();
    $l$loop_0: while (true) {
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!!stack.o()) {
        break $l$loop_0;
      }
      var i = stack.k3(stack.m() - 1 | 0);
      if (!seen.e(i))
        continue $l$loop_0;
      out.ej_1[i] = 0;
      var cx = i % w | 0;
      var cy = i / w | 0;
      var inductionVariable_0 = -1;
      if (inductionVariable_0 <= 1)
        do {
          var dy = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var inductionVariable_1 = -1;
          if (inductionVariable_1 <= 1)
            $l$loop_1: do {
              var dx_0 = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              var nx = cx + dx_0 | 0;
              var ny = cy + dy | 0;
              if (!(bx0 <= nx ? nx <= bx1 : false) || !(by0 <= ny ? ny <= by1 : false))
                continue $l$loop_1;
              var ni = imul(ny, w) + nx | 0;
              if (!(src.ej_1[ni] === 0) && !seen.z(ni)) {
                stack.e(ni);
              }
            }
             while (inductionVariable_1 <= 1);
        }
         while (inductionVariable_0 <= 1);
    }
  }
  function assignBands($this, staves, height) {
    var iterator = staves.j();
    var index = 0;
    while (iterator.k()) {
      var i = index;
      index = index + 1 | 0;
      var s = iterator.l();
      var reach = 6.0 * s.nj();
      // Inline function 'kotlin.math.roundToInt' call
      var this_0 = s.rk() - reach;
      var top = roundToInt(this_0);
      // Inline function 'kotlin.math.roundToInt' call
      var this_1 = s.sk() + reach;
      var bottom = roundToInt(this_1);
      if (i > 0) {
        var tmp3 = top;
        // Inline function 'kotlin.math.roundToInt' call
        var this_2 = (staves.n(i - 1 | 0).sk() + s.rk()) / 2.0;
        // Inline function 'kotlin.math.max' call
        var b = roundToInt(this_2);
        top = Math.max(tmp3, b);
      }
      if (i < (staves.m() - 1 | 0)) {
        var tmp6 = bottom;
        // Inline function 'kotlin.math.roundToInt' call
        var this_3 = (s.sk() + staves.n(i + 1 | 0).rk()) / 2.0;
        // Inline function 'kotlin.math.min' call
        var b_0 = roundToInt(this_3);
        bottom = Math.min(tmp6, b_0);
      }
      s.lj_1 = coerceIn(top, 0, height - 1 | 0);
      s.mj_1 = coerceIn(bottom, 0, height - 1 | 0);
    }
  }
  function groupSystems($this, bin, staves) {
    var systems = ArrayList_init_$Create$();
    var inductionVariable = 0;
    var last_0 = staves.m() - 1 | 0;
    if (inductionVariable <= last_0)
      $l$loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (i === 0) {
          systems.e(mutableListOf([0]));
          continue $l$loop;
        }
        var a = staves.n(i - 1 | 0);
        var b = staves.n(i);
        if (isConnected($this, bin, a, b) || b.rk() - a.sk() < a.nj() * 6.0)
          last(systems).e(i);
        else
          systems.e(mutableListOf([i]));
      }
       while (inductionVariable <= last_0);
    return systems;
  }
  function isConnected($this, bin, a, b) {
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = a.sk() + 1;
    var y0 = roundToInt(this_0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = b.rk() - 1;
    var y1 = roundToInt(this_1);
    if (y1 <= y0)
      return true;
    var _iterator__ex2g4s = listOf([a.ij_1, a.jj_1, b.ij_1, b.jj_1]).j();
    while (_iterator__ex2g4s.k()) {
      var x = _iterator__ex2g4s.l();
      var inductionVariable = -3;
      if (inductionVariable <= 3)
        $l$loop: do {
          var dx = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var xx = x + dx | 0;
          if (!(0 <= xx ? xx < bin.cj_1 : false))
            continue $l$loop;
          var gap = 0;
          var ok = true;
          var inductionVariable_0 = y0;
          if (inductionVariable_0 <= y1)
            $l$loop_0: do {
              var y = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
              var y_0 = y;
              if (!(bin.ej_1[imul(y_0, bin.cj_1) + xx | 0] === 0))
                gap = 0;
              else {
                gap = gap + 1 | 0;
                if (gap > 3) {
                  ok = false;
                  break $l$loop_0;
                }
              }
            }
             while (!(y === y1));
          if (ok)
            return true;
        }
         while (inductionVariable <= 3);
    }
    return false;
  }
  function resolveClefs($this, staves, headers, systems, warnings) {
    // Inline function 'kotlin.arrayOfNulls' call
    var size = staves.m();
    var result = Array(size);
    var byPosition = HashMap_init_$Create$();
    var _iterator__ex2g4s = systems.j();
    while (_iterator__ex2g4s.k()) {
      var system = _iterator__ex2g4s.l();
      var iterator = system.j();
      var index = 0;
      while (iterator.k()) {
        var pos = index;
        index = index + 1 | 0;
        var si = iterator.l();
        var found = headers.n(si).hp_1;
        var tmp;
        if (!(found == null)) {
          tmp = to(found, headers.n(si).jp_1);
        } else {
          var tmp0_elvis_lhs = byPosition.h1(pos);
          tmp = tmp0_elvis_lhs == null ? to($this.eu_1.ps_1, 0) : tmp0_elvis_lhs;
        }
        var pair = tmp;
        if (found == null) {
          var tmp_0 = si + 1 | 0;
          // Inline function 'kotlin.text.lowercase' call
          // Inline function 'kotlin.js.asDynamic' call
          var tmp$ret$2 = pair.gc_1.l1_1.toLowerCase();
          warnings.e('Staff ' + tmp_0 + ': no clef found, using ' + tmp$ret$2);
        }
        result[si] = pair;
        // Inline function 'kotlin.collections.set' call
        byPosition.b3(pos, pair);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(result.length);
    var inductionVariable = 0;
    var last = result.length;
    while (inductionVariable < last) {
      var item = result[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$4 = item == null ? to($this.eu_1.ps_1, 0) : item;
      destination.e(tmp$ret$4);
    }
    return destination;
  }
  function resolveKeys($this, headers, systems, warnings) {
    var tmp = 0;
    var tmp_0 = headers.m();
    var tmp_1 = new Int32Array(tmp_0);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      tmp_1[tmp_2] = headers.n(tmp_2).pp_1;
      tmp = tmp + 1 | 0;
    }
    var fifths = tmp_1;
    var tmp_3 = 0;
    var tmp_4 = headers.m();
    var tmp_5 = booleanArray(tmp_4);
    while (tmp_3 < tmp_4) {
      var tmp_6 = tmp_3;
      tmp_5[tmp_6] = headers.n(tmp_6).qp_1;
      tmp_3 = tmp_3 + 1 | 0;
    }
    var verified = tmp_5;
    var _iterator__ex2g4s = systems.j();
    $l$loop: while (_iterator__ex2g4s.k()) {
      var system = _iterator__ex2g4s.l();
      var votes = HashMap_init_$Create$();
      var _iterator__ex2g4s_0 = system.j();
      while (_iterator__ex2g4s_0.k()) {
        var si = _iterator__ex2g4s_0.l();
        var weight = verified[si] ? 2 : headers.n(si).rp_1 ? 1 : 0;
        if (weight > 0) {
          var tmp1 = fifths[si];
          var tmp0_elvis_lhs = votes.h1(fifths[si]);
          // Inline function 'kotlin.collections.set' call
          var value = (tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs) + weight | 0;
          votes.b3(tmp1, value);
        }
      }
      // Inline function 'kotlin.collections.isNotEmpty' call
      var confirmed = !votes.o();
      if (!confirmed) {
        var _iterator__ex2g4s_1 = system.j();
        while (_iterator__ex2g4s_1.k()) {
          var si_0 = _iterator__ex2g4s_1.l();
          var tmp5 = fifths[si_0];
          var tmp1_elvis_lhs = votes.h1(fifths[si_0]);
          // Inline function 'kotlin.collections.set' call
          var value_0 = (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) + 1 | 0;
          votes.b3(tmp5, value_0);
        }
      }
      if (votes.o())
        continue $l$loop;
      var tmp_7 = votes.k1();
      // Inline function 'kotlin.comparisons.compareByDescending' call
      var tmp_8 = OmrEngine$resolveKeys$lambda;
      // Inline function 'kotlin.comparisons.thenBy' call
      var this_0 = new sam$kotlin_Comparator$0_7(tmp_8);
      var tmp_9 = OmrEngine$resolveKeys$lambda_0(this_0, confirmed);
      var tmp$ret$6 = new sam$kotlin_Comparator$0_7(tmp_9);
      var best = first(sortedWith(tmp_7, tmp$ret$6)).d1();
      if (!confirmed) {
        var _iterator__ex2g4s_2 = system.j();
        while (_iterator__ex2g4s_2.k()) {
          var si_1 = _iterator__ex2g4s_2.l();
          fifths[si_1] = best;
        }
      } else {
        var _iterator__ex2g4s_3 = system.j();
        while (_iterator__ex2g4s_3.k()) {
          var si_2 = _iterator__ex2g4s_3.l();
          if (!(fifths[si_2] === best)) {
            warnings.e('Staff ' + (si_2 + 1 | 0) + ': key signature ' + describe($this, best) + ' agreed with the braced staff');
          }
          fifths[si_2] = best;
          verified[si_2] = true;
        }
      }
    }
    var lastKey = HashMap_init_$Create$();
    var lastVerified = HashMap_init_$Create$();
    var _iterator__ex2g4s_4 = systems.j();
    while (_iterator__ex2g4s_4.k()) {
      var system_0 = _iterator__ex2g4s_4.l();
      var iterator = system_0.j();
      var index = 0;
      while (iterator.k()) {
        var pos = index;
        index = index + 1 | 0;
        var si_3 = iterator.l();
        var bare = !verified[si_3] && !headers.n(si_3).rp_1 && headers.n(si_3).sp_1.o();
        var prev = lastKey.h1(pos);
        if (bare && !(prev == null) && !(prev === 0) && lastVerified.h1(pos) === true) {
          fifths[si_3] = prev;
          warnings.e('Staff ' + (si_3 + 1 | 0) + ': key signature carried over (' + describe($this, prev) + ')');
        } else {
          // Inline function 'kotlin.collections.set' call
          var value_1 = fifths[si_3];
          lastKey.b3(pos, value_1);
          // Inline function 'kotlin.collections.set' call
          var value_2 = verified[si_3];
          lastVerified.b3(pos, value_2);
        }
      }
    }
    // Inline function 'kotlin.collections.map' call
    var this_1 = get_indices(fifths);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var inductionVariable = this_1.ae_1;
    var last = this_1.be_1;
    if (inductionVariable <= last)
      do {
        var item = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = item;
        var tmp$ret$9 = to(fifths[it], verified[it]);
        destination.e(tmp$ret$9);
      }
       while (!(item === last));
    return destination;
  }
  function computeConfidence($this, staves, notes, stats, warnings) {
    if (staves.o())
      return 0.0;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp;
      if (isInterface(staves, Collection)) {
        tmp = staves.o();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = 0;
        break $l$block;
      }
      var count = 0;
      var _iterator__ex2g4s = staves.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        if (element.rl_1) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$0 = count;
    }
    var clefRatio = tmp$ret$0 / staves.m();
    var tmp$ret$2;
    $l$block_0: {
      // Inline function 'kotlin.collections.count' call
      var tmp_0;
      if (isInterface(staves, Collection)) {
        tmp_0 = staves.o();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$2 = 0;
        break $l$block_0;
      }
      var count_0 = 0;
      var _iterator__ex2g4s_0 = staves.j();
      while (_iterator__ex2g4s_0.k()) {
        var element_0 = _iterator__ex2g4s_0.l();
        if (element_0.dm_1 || element_0.tl_1 === 0) {
          count_0 = count_0 + 1 | 0;
          checkCountOverflow(count_0);
        }
      }
      tmp$ret$2 = count_0;
    }
    var keyRatio = tmp$ret$2 / staves.m();
    var coreRatio = stats.nt_1 === 0 ? 1.0 : stats.ot_1 / stats.nt_1;
    var tmp$ret$4;
    $l$block_1: {
      // Inline function 'kotlin.collections.count' call
      var tmp_1;
      if (isInterface(staves, Collection)) {
        tmp_1 = staves.o();
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp$ret$4 = 0;
        break $l$block_1;
      }
      var count_1 = 0;
      var _iterator__ex2g4s_1 = staves.j();
      while (_iterator__ex2g4s_1.k()) {
        var element_1 = _iterator__ex2g4s_1.l();
        var tmp$ret$5;
        $l$block_3: {
          // Inline function 'kotlin.collections.any' call
          var tmp_2;
          if (isInterface(notes, Collection)) {
            tmp_2 = notes.o();
          } else {
            tmp_2 = false;
          }
          if (tmp_2) {
            tmp$ret$5 = false;
            break $l$block_3;
          }
          var _iterator__ex2g4s_2 = notes.j();
          while (_iterator__ex2g4s_2.k()) {
            var element_2 = _iterator__ex2g4s_2.l();
            if (element_2.nq_1 === element_1.nl_1) {
              tmp$ret$5 = true;
              break $l$block_3;
            }
          }
          tmp$ret$5 = false;
        }
        if (tmp$ret$5) {
          count_1 = count_1 + 1 | 0;
          checkCountOverflow(count_1);
        }
      }
      tmp$ret$4 = count_1;
    }
    var noteRatio = tmp$ret$4 / staves.m();
    var confidence = coerceIn_0(0.35 * clefRatio + keyRatio * 0.2 + 0.2 * coreRatio + 0.25 * noteRatio, 0.0, 1.0);
    if (keyRatio < 1.0) {
      warnings.e('Some key signatures could not be confirmed');
    }
    if (coreRatio < 0.7) {
      warnings.e('Many notehead candidates were rejected');
    }
    if (noteRatio < 1.0) {
      warnings.e('Some staves have no notes');
    }
    return confidence;
  }
  function describe($this, fifths) {
    return fifths > 0 ? '' + fifths + ' sharp' + (!(fifths === 1) ? 's' : '') : fifths < 0 ? '' + (-fifths | 0) + ' flat' + (!(fifths === -1) ? 's' : '') : 'no sharps or flats';
  }
  function chordHeld($this, heads, p, c, g, noLines, bin) {
    var near = 0.6 * g.nj();
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = heads.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      var tmp;
      if (!(element === p)) {
        // Inline function 'kotlin.math.abs' call
        var x = element.fi_1 - p.fi_1;
        tmp = Math.abs(x) < near;
      } else {
        tmp = false;
      }
      if (tmp) {
        destination.e(element);
      }
    }
    var from = destination;
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = heads.j();
    while (_iterator__ex2g4s_0.k()) {
      var element_0 = _iterator__ex2g4s_0.l();
      var tmp_0;
      if (!(element_0 === c)) {
        // Inline function 'kotlin.math.abs' call
        var x_0 = element_0.fi_1 - c.fi_1;
        tmp_0 = Math.abs(x_0) < near;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        destination_0.e(element_0);
      }
    }
    var to = destination_0;
    if (from.o() || to.o())
      return false;
    var _iterator__ex2g4s_1 = from.j();
    $l$loop: while (_iterator__ex2g4s_1.k()) {
      var a = _iterator__ex2g4s_1.l();
      // Inline function 'kotlin.math.roundToInt' call
      var this_0 = g.pk(a.gi_1);
      var step = roundToInt(this_0);
      var tmp$ret$11;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s_2 = to.j();
        while (_iterator__ex2g4s_2.k()) {
          var element_1 = _iterator__ex2g4s_2.l();
          // Inline function 'kotlin.math.roundToInt' call
          var this_1 = g.pk(element_1.gi_1);
          if (roundToInt(this_1) === step) {
            tmp$ret$11 = element_1;
            break $l$block;
          }
        }
        tmp$ret$11 = null;
      }
      var tmp0_elvis_lhs = tmp$ret$11;
      var tmp_1;
      if (tmp0_elvis_lhs == null) {
        continue $l$loop;
      } else {
        tmp_1 = tmp0_elvis_lhs;
      }
      var b = tmp_1;
      if (Ties_instance.gu(noLines, bin, g, a.hi_1, b.hi_1, b.gi_1))
        return true;
    }
    return false;
  }
  function Companion_8() {
    this.bu_1 = 18;
    this.cu_1 = null;
    this.du_1 = null;
  }
  var Companion_instance_8;
  function Companion_getInstance_8() {
    return Companion_instance_8;
  }
  function sam$kotlin_Comparator$0_7(function_0) {
    this.hu_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_7).cd = function (a, b) {
    return this.hu_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_7).compare = function (a, b) {
    return this.cd(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_7).h2 = function () {
    return this.hu_1;
  };
  protoOf(sam$kotlin_Comparator$0_7).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.h2(), other.h2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_7).hashCode = function () {
    return hashCode(this.h2());
  };
  function analyze$checkCancel($isCancelled) {
    if ($isCancelled())
      throw new OmrCancelledException();
  }
  function analyze$bandOf(field, g) {
    var tmp = ensureNotNull(field);
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = g.lj_1 - 3.0 * g.nj();
    var tmp_0 = roundToInt(this_0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = g.mj_1 + 3.0 * g.nj();
    var tmp$ret$1 = roundToInt(this_1);
    return tmp.hr(tmp_0, tmp$ret$1);
  }
  function analyze$inChord(candidates, g, c) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(candidates, Collection)) {
        tmp = candidates.o();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = candidates.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        var tmp_0;
        var tmp_1;
        if (!(element === c) && !element.ji_1) {
          // Inline function 'kotlin.math.abs' call
          var x = element.fi_1 - c.fi_1;
          tmp_1 = Math.abs(x) <= 1.2 * g.nj();
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          // Inline function 'kotlin.math.abs' call
          var x_0 = element.gi_1 - c.gi_1;
          tmp_0 = Math.abs(x_0) <= 1.5 * g.nj();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function analyze$besideWhole(candidates, g, c) {
    var tmp;
    if (!c.ki_1) {
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_0;
        if (isInterface(candidates, Collection)) {
          tmp_0 = candidates.o();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = candidates.j();
        while (_iterator__ex2g4s.k()) {
          var element = _iterator__ex2g4s.l();
          var tmp_1;
          var tmp_2;
          if (element.ki_1) {
            // Inline function 'kotlin.math.abs' call
            var x = element.fi_1 - c.fi_1;
            tmp_2 = Math.abs(x) <= 2.0 * g.nj();
          } else {
            tmp_2 = false;
          }
          if (tmp_2) {
            // Inline function 'kotlin.math.abs' call
            var x_0 = element.gi_1 - c.gi_1;
            tmp_1 = Math.abs(x_0) <= 0.75 * g.nj();
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
        tmp$ret$0 = false;
      }
      tmp = tmp$ret$0;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function analyze$back(slope, w, h, x, y) {
    return Deskew_instance.tn(x, y, slope, w, h);
  }
  function analyze$backRect(slope, w, h, r) {
    var _destruct__k2r9zo = analyze$back(slope, w, h, r.cr(), r.dr());
    var cx = _destruct__k2r9zo.ic();
    var cy = _destruct__k2r9zo.jc();
    return new PxRect(cx - r.wi() / 2.0, cy - r.xi() / 2.0, cx + r.wi() / 2.0, cy + r.xi() / 2.0);
  }
  function digitShaped$wideRows(h, $x0, $x1, w, $noLines, r0, r1) {
    var rows = 0;
    var wide = 0;
    // Inline function 'kotlin.math.roundToInt' call
    var inductionVariable = roundToInt(r0);
    // Inline function 'kotlin.math.roundToInt' call
    var last = roundToInt(r1);
    if (inductionVariable <= last)
      $l$loop: do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(0 <= y ? y < h : false))
          continue $l$loop;
        var lo = -1;
        var hi = -1;
        var inductionVariable_0 = coerceAtLeast($x0, 0);
        var last_0 = coerceAtMost($x1, w - 1 | 0);
        if (inductionVariable_0 <= last_0)
          do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (!($noLines.ej_1[imul(y, w) + x | 0] === 0)) {
              if (lo < 0)
                lo = x;
              hi = x;
            }
          }
           while (!(x === last_0));
        rows = rows + 1 | 0;
        if (lo >= 0 && ((hi - lo | 0) + 1 | 0) >= 0.45 * (($x1 - $x0 | 0) + 1 | 0)) {
          wide = wide + 1 | 0;
        }
      }
       while (!(y === last));
    return rows > 0 && wide >= rows * 0.4;
  }
  function commonTime$span($noLines, r, y) {
    if (!(0 <= y ? y < $noLines.dj_1 : false))
      return null;
    var lo = -1;
    var hi = -1;
    var inductionVariable = r.bi_1;
    var last = r.di_1;
    if (inductionVariable <= last)
      do {
        var x = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp;
        if (0 <= x ? x < $noLines.cj_1 : false) {
          // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
          var x_0 = x;
          tmp = !($noLines.ej_1[imul(y, $noLines.cj_1) + x_0 | 0] === 0);
        } else {
          tmp = false;
        }
        if (tmp) {
          if (lo < 0)
            lo = x;
          hi = x;
        }
      }
       while (!(x === last));
    return lo < 0 ? null : to(lo, hi);
  }
  function commonTime$closed(w, $noLines, r, y) {
    var tmp0_safe_receiver = commonTime$span($noLines, r, y);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = ((tmp0_safe_receiver.hc_1 - tmp0_safe_receiver.gc_1 | 0) + 1 | 0) >= 0.5 * w;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs;
  }
  function stemOf$run($img, need, gapTol, x, y, dy) {
    if (!(0 <= x ? x < $img.cj_1 : false))
      return 0;
    var yy = y;
    var n = 0;
    var gap = 0;
    $l$loop: while ((0 <= yy ? yy < $img.dj_1 : false) && n < (need + gapTol | 0)) {
      if (!($img.ej_1[imul(yy, $img.cj_1) + x | 0] === 0)) {
        n = n + (gap + 1 | 0) | 0;
        gap = 0;
      } else {
        gap = gap + 1 | 0;
        if (gap > gapTol)
          break $l$loop;
      }
      yy = yy + dy | 0;
    }
    return n;
  }
  function OmrEngine$analyze$lambda(it) {
    return Unit_instance;
  }
  function OmrEngine$analyze$lambda_0() {
    return false;
  }
  function OmrEngine$analyze$lambda_1(it) {
    return it.fi_1;
  }
  function OmrEngine$analyze$lambda_2(it) {
    return it.gi_1;
  }
  function OmrEngine$midStaffTimeSignatures$lambda($noLines) {
    return function (it) {
      return !($noLines.ej_1[it] === 0);
    };
  }
  function OmrEngine$midStaffTimeSignatures$lambda_0(it) {
    return '[' + it.ni_1 + '-' + it.pi_1 + ' ' + it.oi_1 + '-' + it.qi_1 + ']';
  }
  function OmrEngine$resolveKeys$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.e1();
    var tmp$ret$1 = a.e1();
    return compareValues(tmp, tmp$ret$1);
  }
  function OmrEngine$resolveKeys$lambda_0($this, $confirmed) {
    return function (a, b) {
      var previousCompare = $this.compare(a, b);
      var tmp;
      if (!(previousCompare === 0)) {
        tmp = previousCompare;
      } else {
        // Inline function 'kotlin.comparisons.compareValuesBy' call
        var tmp_0 = $confirmed ? -abs(a.d1()) | 0 : abs(a.d1());
        var tmp$ret$1 = $confirmed ? -abs(b.d1()) | 0 : abs(b.d1());
        tmp = compareValues(tmp_0, tmp$ret$1);
      }
      return tmp;
    };
  }
  function OmrEngine(options) {
    options = options === VOID ? new OmrOptions() : options;
    this.eu_1 = options;
  }
  protoOf(OmrEngine).iu = function (image, pageIndex, progress, isCancelled) {
    var clock = new Stopwatch();
    var warnings = ArrayList_init_$Create$();
    var slope = Deskew_instance.rn(image, this.eu_1.qs_1);
    var skewed = Deskew_instance.vn(slope);
    var work0 = skewed ? Deskew_instance.sn(image, slope) : image;
    if (skewed) {
      warnings.e('Page straightened by ' + fixed2(Deskew_instance.un(slope)) + ' degrees');
    }
    progress(0.05);
    analyze$checkCancel(isCancelled);
    var bin = Companion_instance_9.ju(work0, this.eu_1.qs_1);
    progress(0.08);
    analyze$checkCancel(isCancelled);
    var geometries = StaffDetector_instance.lu(bin);
    var threshold = this.eu_1.qs_1;
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([185, 215]);
    var inductionVariable = 0;
    var last_0 = indexedObject.length;
    $l$loop_0: while (inductionVariable < last_0) {
      var t = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (t <= this.eu_1.qs_1)
        continue $l$loop_0;
      var lighter = Companion_instance_9.ju(work0, t);
      var more = StaffDetector_instance.lu(lighter);
      if (more.m() <= geometries.m())
        continue $l$loop_0;
      bin = lighter;
      geometries = more;
      threshold = t;
    }
    if (!(threshold === this.eu_1.qs_1)) {
      warnings.e('Faint staff lines: read at a lighter threshold');
    }
    var inductionVariable_0 = 1;
    if (inductionVariable_0 <= 2)
      $l$loop_1: do {
        var spread = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var more_0 = StaffDetector_instance.mu(bin, spread);
        if (more_0.m() <= geometries.m())
          continue $l$loop_1;
        geometries = more_0;
        warnings.e('Broken staff lines: joined across ' + spread + ' row' + (spread > 1 ? 's' : ''));
        break $l$loop_1;
      }
       while (inductionVariable_0 <= 2);
    progress(0.2);
    analyze$checkCancel(isCancelled);
    if (geometries.o()) {
      return new PageAnalysis(pageIndex, image.ln_1, image.mn_1, 18, emptyList(), emptyList(), 0.0, plus_0(warnings, 'No staves found'), clock.ou());
    }
    assignBands(this, geometries, work0.mn_1);
    var noLines = StaffDetector_instance.pu(bin, geometries);
    progress(0.3);
    analyze$checkCancel(isCancelled);
    var scratch = new Int8Array(imul(work0.ln_1, work0.mn_1));
    var visited = new Int8Array(imul(work0.ln_1, work0.mn_1));
    var labeler = new ComponentLabeler(work0.ln_1, work0.mn_1);
    var stats = new Stats();
    // Inline function 'kotlin.collections.map' call
    var this_0 = geometries;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var tmp$ret$1 = HeaderReader_instance.wp(noLines, item, visited, labeler);
      destination.e(tmp$ret$1);
    }
    var clefReadings = destination;
    var systems = groupSystems(this, bin, geometries);
    var clefPairs = resolveClefs(this, geometries, clefReadings, systems, warnings);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(clefPairs, 10));
    var _iterator__ex2g4s_0 = clefPairs.j();
    while (_iterator__ex2g4s_0.k()) {
      var item_0 = _iterator__ex2g4s_0.l();
      var tmp$ret$4 = item_0.gc_1;
      destination_0.e(tmp$ret$4);
    }
    var clefs = destination_0;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(clefPairs, 10));
    var _iterator__ex2g4s_1 = clefPairs.j();
    while (_iterator__ex2g4s_1.k()) {
      var item_1 = _iterator__ex2g4s_1.l();
      var tmp$ret$7 = item_1.hc_1;
      destination_1.e(tmp$ret$7);
    }
    var octaves = destination_1;
    // Inline function 'kotlin.collections.mapIndexed' call
    var this_1 = geometries;
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var index = 0;
    var _iterator__ex2g4s_2 = this_1.j();
    while (_iterator__ex2g4s_2.k()) {
      var item_2 = _iterator__ex2g4s_2.l();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var i = checkIndexOverflow(_unary__edvuaz);
      var tmp$ret$10 = HeaderReader_instance.yp(noLines, item_2, clefReadings.n(i), clefs.n(i));
      destination_2.e(tmp$ret$10);
    }
    var headers = destination_2;
    var keyReadings = resolveKeys(this, headers, systems, warnings);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(keyReadings, 10));
    var _iterator__ex2g4s_3 = keyReadings.j();
    while (_iterator__ex2g4s_3.k()) {
      var item_3 = _iterator__ex2g4s_3.l();
      var tmp$ret$13 = item_3.gc_1;
      destination_3.e(tmp$ret$13);
    }
    var fifthsList = destination_3;
    progress(0.4);
    analyze$checkCancel(isCancelled);
    var field = this.eu_1.rs_1 ? new InkField(work0) : null;
    var headNet = !(field == null) ? NetModels_getInstance().ys() : null;
    var work = ArrayList_init_$Create$();
    var iterator = geometries.j();
    var index_0 = 0;
    while (iterator.k()) {
      var si = index_0;
      index_0 = index_0 + 1 | 0;
      var g = iterator.l();
      analyze$checkCancel(isCancelled);
      var header = headers.n(si);
      var ruleHeads = NoteheadDetector_instance.wt(bin, noLines, g, header.up_1, scratch, visited, labeler, stats);
      var tmp0_safe_receiver = header.np_1;
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.math.roundToInt' call
        var this_2 = 0.3 * g.nj();
        var tmp$ret$16 = roundToInt(this_2);
        tmp = tmp0_safe_receiver.di_1 + tmp$ret$16 | 0;
      }
      var tmp1_elvis_lhs = tmp;
      var searchFrom = tmp1_elvis_lhs == null ? header.up_1 : tmp1_elvis_lhs;
      // Inline function 'kotlin.takeIf' call
      var this_3 = header.tp_1;
      var tmp_0;
      var tmp_1;
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!this_3.o()) {
        var tmp_2;
        // Inline function 'kotlin.collections.minOf' call
        var iterator_0 = this_3.j();
        if (!iterator_0.k())
          throw NoSuchElementException_init_$Create$();
        var minValue = iterator_0.l().bi_1;
        while (iterator_0.k()) {
          var v = iterator_0.l().bi_1;
          if (compareTo(minValue, v) > 0) {
            minValue = v;
          }
        }
        var tmp_3 = minValue;
        // Inline function 'kotlin.collections.maxOf' call
        var iterator_1 = this_3.j();
        if (!iterator_1.k())
          throw NoSuchElementException_init_$Create$();
        var maxValue = iterator_1.l().di_1;
        while (iterator_1.k()) {
          var v_0 = iterator_1.l().di_1;
          if (compareTo(maxValue, v_0) < 0) {
            maxValue = v_0;
          }
        }
        var tmp$ret$25 = maxValue;
        if (digitShaped(this, noLines, g, tmp_3, tmp$ret$25)) {
          tmp_2 = true;
        } else {
          tmp_2 = commonTime(this, noLines, g, this_3);
        }
        tmp_1 = tmp_2;
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp_0 = this_3;
      } else {
        tmp_0 = null;
      }
      // Inline function 'kotlin.collections.orEmpty' call
      var tmp0_elvis_lhs = tmp_0;
      var timeSig = tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
      var tmp_4;
      if (!(headNet == null)) {
        var tmp_5 = NetHeads_instance;
        var tmp_6 = analyze$bandOf(field, g);
        // Inline function 'kotlin.math.min' call
        var b = header.up_1;
        var tmp$ret$29 = Math.min(searchFrom, b);
        tmp_4 = tmp_5.jt(tmp_6, g, tmp$ret$29, headNet, ruleHeads, timeSig);
      } else {
        tmp_4 = ruleHeads;
      }
      var candidates = tmp_4;
      work.e(new StaffWork(candidates, BarlineDetector_instance.qk(bin, g, header.up_1, candidates)));
      progress((si + 1 | 0) * 0.3 / geometries.m() + 0.4);
    }
    // Inline function 'kotlin.collections.mapIndexed' call
    var this_4 = geometries;
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
    var index_1 = 0;
    var _iterator__ex2g4s_4 = this_4.j();
    while (_iterator__ex2g4s_4.k()) {
      var item_4 = _iterator__ex2g4s_4.l();
      var _unary__edvuaz_0 = index_1;
      index_1 = _unary__edvuaz_0 + 1 | 0;
      var si_0 = checkIndexOverflow(_unary__edvuaz_0);
      var tmp$ret$30 = midStaffTimeSignatures(this, noLines, item_4, headers.n(si_0).up_1, work.n(si_0).au_1, visited, labeler);
      destination_4.e(tmp$ret$30);
    }
    var sigsPerStaff = destination_4;
    var iterator_2 = geometries.j();
    var index_2 = 0;
    $l$loop_2: while (iterator_2.k()) {
      var si_1 = index_2;
      index_2 = index_2 + 1 | 0;
      var g_0 = iterator_2.l();
      var tmp$ret$34;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s_5 = systems.j();
        while (_iterator__ex2g4s_5.k()) {
          var element = _iterator__ex2g4s_5.l();
          if (element.z(si_1)) {
            tmp$ret$34 = element;
            break $l$block;
          }
        }
        tmp$ret$34 = null;
      }
      var tmp2_safe_receiver = tmp$ret$34;
      var tmp_7;
      if (tmp2_safe_receiver == null) {
        tmp_7 = null;
      } else {
        // Inline function 'kotlin.collections.filter' call
        // Inline function 'kotlin.collections.filterTo' call
        var destination_5 = ArrayList_init_$Create$();
        var _iterator__ex2g4s_6 = tmp2_safe_receiver.j();
        while (_iterator__ex2g4s_6.k()) {
          var element_0 = _iterator__ex2g4s_6.l();
          if (!(element_0 === si_1)) {
            destination_5.e(element_0);
          }
        }
        tmp_7 = destination_5;
      }
      // Inline function 'kotlin.collections.orEmpty' call
      var tmp0_elvis_lhs_0 = tmp_7;
      var others = tmp0_elvis_lhs_0 == null ? emptyList() : tmp0_elvis_lhs_0;
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = sigsPerStaff.n(si_1);
      // Inline function 'kotlin.collections.filterTo' call
      var destination_6 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_7 = tmp0.j();
      while (_iterator__ex2g4s_7.k()) {
        var element_1 = _iterator__ex2g4s_7.l();
        var tmp_8;
        if (others.o()) {
          tmp_8 = true;
        } else {
          var tmp$ret$39;
          $l$block_3: {
            // Inline function 'kotlin.collections.any' call
            var tmp_9;
            if (isInterface(others, Collection)) {
              tmp_9 = others.o();
            } else {
              tmp_9 = false;
            }
            if (tmp_9) {
              tmp$ret$39 = false;
              break $l$block_3;
            }
            var _iterator__ex2g4s_8 = others.j();
            while (_iterator__ex2g4s_8.k()) {
              var element_2 = _iterator__ex2g4s_8.l();
              var tmp0_0 = sigsPerStaff.n(element_2);
              var tmp$ret$40;
              $l$block_2: {
                // Inline function 'kotlin.collections.any' call
                var tmp_10;
                if (isInterface(tmp0_0, Collection)) {
                  tmp_10 = tmp0_0.o();
                } else {
                  tmp_10 = false;
                }
                if (tmp_10) {
                  tmp$ret$40 = false;
                  break $l$block_2;
                }
                var _iterator__ex2g4s_9 = tmp0_0.j();
                while (_iterator__ex2g4s_9.k()) {
                  var element_3 = _iterator__ex2g4s_9.l();
                  if (abs(element_3.bi_1 - element_1.bi_1 | 0) < 1.5 * g_0.nj()) {
                    tmp$ret$40 = true;
                    break $l$block_2;
                  }
                }
                tmp$ret$40 = false;
              }
              if (tmp$ret$40) {
                tmp$ret$39 = true;
                break $l$block_3;
              }
            }
            tmp$ret$39 = false;
          }
          tmp_8 = tmp$ret$39;
        }
        if (tmp_8) {
          destination_6.e(element_1);
        }
      }
      var sigs = destination_6;
      if (sigs.o())
        continue $l$loop_2;
      var pad = 0.2 * g_0.nj();
      // Inline function 'kotlin.collections.filterNot' call
      var tmp0_1 = work.n(si_1).zt_1;
      // Inline function 'kotlin.collections.filterNotTo' call
      var destination_7 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_10 = tmp0_1.j();
      while (_iterator__ex2g4s_10.k()) {
        var element_4 = _iterator__ex2g4s_10.l();
        var tmp$ret$46;
        $l$block_5: {
          // Inline function 'kotlin.collections.any' call
          var tmp_11;
          if (isInterface(sigs, Collection)) {
            tmp_11 = sigs.o();
          } else {
            tmp_11 = false;
          }
          if (tmp_11) {
            tmp$ret$46 = false;
            break $l$block_5;
          }
          var _iterator__ex2g4s_11 = sigs.j();
          while (_iterator__ex2g4s_11.k()) {
            var element_5 = _iterator__ex2g4s_11.l();
            if (element_4.fi_1 >= element_5.bi_1 - pad && element_4.fi_1 <= element_5.di_1 + pad && element_4.gi_1 >= element_5.ci_1 - pad && element_4.gi_1 <= element_5.ei_1 + pad) {
              tmp$ret$46 = true;
              break $l$block_5;
            }
          }
          tmp$ret$46 = false;
        }
        if (!tmp$ret$46) {
          destination_7.e(element_4);
        }
      }
      work.c3(si_1, new StaffWork(destination_7, work.n(si_1).au_1));
    }
    var tmp_12 = geometries;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_8 = ArrayList_init_$Create$_0(collectionSizeOrDefault(work, 10));
    var _iterator__ex2g4s_12 = work.j();
    while (_iterator__ex2g4s_12.k()) {
      var item_5 = _iterator__ex2g4s_12.l();
      var tmp$ret$51 = item_5.zt_1;
      destination_8.e(tmp$ret$51);
    }
    var accImage = eraseHeadsAndStems(this, noLines, tmp_12, destination_8);
    var tmp3_safe_receiver = Companion_instance_8.cu_1;
    if (tmp3_safe_receiver == null)
      null;
    else
      tmp3_safe_receiver(accImage);
    var accNet = !(field == null) ? NetModels_getInstance().zs() : null;
    var iterator_3 = geometries.j();
    var index_3 = 0;
    while (iterator_3.k()) {
      var si_2 = index_3;
      index_3 = index_3 + 1 | 0;
      var g_1 = iterator_3.l();
      analyze$checkCancel(isCancelled);
      if (!(accNet == null)) {
        NetAccidentals_instance.mt(accImage, analyze$bandOf(field, g_1), g_1, headers.n(si_2).up_1, work.n(si_2).zt_1, accNet, VOID, noLines);
      } else {
        AccidentalDetector_instance.gj(accImage, g_1, headers.n(si_2).up_1, work.n(si_2).zt_1, visited, labeler);
      }
      progress((si_2 + 1 | 0) * 0.2 / geometries.m() + 0.7);
    }
    var _iterator__ex2g4s_13 = systems.j();
    while (_iterator__ex2g4s_13.k()) {
      var system = _iterator__ex2g4s_13.l();
      var merged = ArrayList_init_$Create$();
      var _iterator__ex2g4s_14 = system.j();
      while (_iterator__ex2g4s_14.k()) {
        var si_3 = _iterator__ex2g4s_14.l();
        var _iterator__ex2g4s_15 = work.n(si_3).au_1.j();
        while (_iterator__ex2g4s_15.k()) {
          var x = _iterator__ex2g4s_15.l();
          var tmp$ret$54;
          $l$block_7: {
            // Inline function 'kotlin.collections.none' call
            var tmp_13;
            if (isInterface(merged, Collection)) {
              tmp_13 = merged.o();
            } else {
              tmp_13 = false;
            }
            if (tmp_13) {
              tmp$ret$54 = true;
              break $l$block_7;
            }
            var _iterator__ex2g4s_16 = merged.j();
            while (_iterator__ex2g4s_16.k()) {
              var element_6 = _iterator__ex2g4s_16.l();
              // Inline function 'kotlin.math.abs' call
              var x_0 = element_6 - x;
              if (Math.abs(x_0) < geometries.n(si_3).nj()) {
                tmp$ret$54 = false;
                break $l$block_7;
              }
            }
            tmp$ret$54 = true;
          }
          if (tmp$ret$54) {
            merged.e(x);
          }
        }
      }
      sort(merged);
      var _iterator__ex2g4s_17 = system.j();
      while (_iterator__ex2g4s_17.k()) {
        var si_4 = _iterator__ex2g4s_17.l();
        work.n(si_4).au_1 = merged;
      }
    }
    var tmp_14 = KeyChangeDetector_instance;
    var tmp_15 = geometries;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_9 = ArrayList_init_$Create$_0(collectionSizeOrDefault(work, 10));
    var _iterator__ex2g4s_18 = work.j();
    while (_iterator__ex2g4s_18.k()) {
      var item_6 = _iterator__ex2g4s_18.l();
      var tmp$ret$57 = item_6.au_1;
      destination_9.e(tmp$ret$57);
    }
    var keyChanges = tmp_14.or(accImage, tmp_15, clefs, fifthsList, destination_9, systems, visited, labeler);
    var iterator_4 = keyChanges.j();
    var index_4 = 0;
    $l$loop_3: while (iterator_4.k()) {
      var si_5 = index_4;
      index_4 = index_4 + 1 | 0;
      var changes = iterator_4.l();
      if (changes.o())
        continue $l$loop_3;
      var _iterator__ex2g4s_19 = work.n(si_5).zt_1.j();
      $l$loop_4: while (_iterator__ex2g4s_19.k()) {
        var c = _iterator__ex2g4s_19.l();
        var tmp4_elvis_lhs = c.mi_1;
        var tmp_16;
        if (tmp4_elvis_lhs == null) {
          continue $l$loop_4;
        } else {
          tmp_16 = tmp4_elvis_lhs;
        }
        var r = tmp_16;
        if (KeyChangeDetector_instance.pr(changes, r)) {
          c.li_1 = Accidental_NONE_getInstance();
          c.mi_1 = null;
        }
      }
      warnings.e('Key change on staff ' + (si_5 + 1 | 0) + ': ' + describe(this, last(changes).jr_1));
    }
    var staves = ArrayList_init_$Create$();
    var notes = ArrayList_init_$Create$();
    var noteCounter = 0;
    var tiedOn = HashMap_init_$Create$();
    var iterator_5 = geometries.j();
    var index_5 = 0;
    while (iterator_5.k()) {
      var si_6 = index_5;
      index_5 = index_5 + 1 | 0;
      var g_2 = iterator_5.l();
      analyze$checkCancel(isCancelled);
      var header_0 = headers.n(si_6);
      var clef = clefs.n(si_6);
      var octaveShift = octaves.n(si_6);
      var candidates_0 = work.n(si_6).zt_1;
      var barlines = work.n(si_6).au_1;
      var changes_0 = keyChanges.n(si_6);
      var activeKey = fifthsList.n(si_6);
      var tracker = new AccidentalTracker(activeKey);
      var nextChange = 0;
      // Inline function 'kotlin.collections.filterNot' call
      // Inline function 'kotlin.collections.filterNotTo' call
      var destination_10 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_20 = candidates_0.j();
      while (_iterator__ex2g4s_20.k()) {
        var element_7 = _iterator__ex2g4s_20.l();
        if (!((element_7.ji_1 && !analyze$inChord(candidates_0, g_2, element_7) || analyze$besideWhole(candidates_0, g_2, element_7)) && stemOf(this, noLines, element_7.hi_1, g_2.nj(), g_2.kj_1) === 0)) {
          destination_10.e(element_7);
        }
      }
      var tmp_17 = destination_10;
      var tmp_18 = OmrEngine$analyze$lambda_1;
      var sorted = sortedWith(tmp_17, compareBy([tmp_18, OmrEngine$analyze$lambda_2]));
      var tmp$ret$64;
      $l$block_8: {
        // Inline function 'kotlin.collections.indexOfFirst' call
        var index_6 = 0;
        var _iterator__ex2g4s_21 = systems.j();
        while (_iterator__ex2g4s_21.k()) {
          var item_7 = _iterator__ex2g4s_21.l();
          if (item_7.z(si_6)) {
            tmp$ret$64 = index_6;
            break $l$block_8;
          }
          index_6 = index_6 + 1 | 0;
        }
        tmp$ret$64 = -1;
      }
      var sysIndex = tmp$ret$64;
      var posInSystem = systems.n(sysIndex).a1(si_6);
      // Inline function 'kotlin.collections.orEmpty' call
      var tmp0_elvis_lhs_1 = tiedOn.h1(to(sysIndex - 1 | 0, posInSystem));
      var tiedIn = tmp0_elvis_lhs_1 == null ? emptyMap() : tmp0_elvis_lhs_1;
      var lastInBar = HashMap_init_$Create$();
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination_11 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_22 = barlines.j();
      while (_iterator__ex2g4s_22.k()) {
        var element_8 = _iterator__ex2g4s_22.l();
        if (element_8 > header_0.up_1 + g_2.nj()) {
          destination_11.e(element_8);
        }
      }
      var tmp5_elvis_lhs = minOrNull(destination_11);
      var firstBarlineX = tmp5_elvis_lhs == null ? 3.4028235E38 : tmp5_elvis_lhs;
      var _iterator__ex2g4s_23 = sorted.j();
      while (_iterator__ex2g4s_23.k()) {
        var c_0 = _iterator__ex2g4s_23.l();
        while (nextChange < changes_0.m() && c_0.fi_1 >= changes_0.n(nextChange).ir_1) {
          activeKey = changes_0.n(nextChange).jr_1;
          tracker = new AccidentalTracker(activeKey);
          nextChange = nextChange + 1 | 0;
        }
        // Inline function 'kotlin.math.roundToInt' call
        var this_5 = g_2.pk(c_0.gi_1);
        var step = roundToInt(this_5);
        var tmp$ret$70;
        $l$block_9: {
          // Inline function 'kotlin.collections.count' call
          var tmp_19;
          if (isInterface(barlines, Collection)) {
            tmp_19 = barlines.o();
          } else {
            tmp_19 = false;
          }
          if (tmp_19) {
            tmp$ret$70 = 0;
            break $l$block_9;
          }
          var count = 0;
          var _iterator__ex2g4s_24 = barlines.j();
          while (_iterator__ex2g4s_24.k()) {
            var element_9 = _iterator__ex2g4s_24.l();
            if (element_9 < c_0.fi_1) {
              count = count + 1 | 0;
              checkCountOverflow(count);
            }
          }
          tmp$ret$70 = count;
        }
        var measure = tmp$ret$70;
        var diatonic = PitchMath_getInstance().xu(clef, step, octaveShift);
        var alt = tracker.bv(measure, diatonic, c_0.li_1);
        var tmp_20;
        if (c_0.li_1.equals(Accidental_NONE_getInstance()) && !tracker.cv(diatonic)) {
          var tmp7_safe_receiver = lastInBar.h1(measure);
          tmp_20 = !((tmp7_safe_receiver == null ? null : tmp7_safe_receiver.f1(diatonic)) === true);
        } else {
          tmp_20 = false;
        }
        if (tmp_20) {
          var tmp6_safe_receiver = lastInBar.h1(measure - 1 | 0);
          var prev = tmp6_safe_receiver == null ? null : tmp6_safe_receiver.h1(diatonic);
          if (!(prev == null) && !(prev.hc_1 === alt) && (Ties_instance.gu(noLines, bin, g_2, prev.gc_1.hi_1, c_0.hi_1, c_0.gi_1) || chordHeld(this, sorted, prev.gc_1, c_0, g_2, noLines, bin))) {
            alt = prev.hc_1;
          } else if (prev == null && c_0.fi_1 < firstBarlineX) {
            var carried = tiedIn.h1(diatonic);
            if (!(carried == null) && !(carried === alt))
              alt = carried;
          }
        }
        // Inline function 'kotlin.collections.getOrPut' call
        var value = lastInBar.h1(measure);
        var tmp_21;
        if (value == null) {
          var answer = HashMap_init_$Create$();
          lastInBar.b3(measure, answer);
          tmp_21 = answer;
        } else {
          tmp_21 = value;
        }
        var tmp49 = tmp_21;
        // Inline function 'kotlin.collections.set' call
        var value_0 = to(c_0, alt);
        tmp49.b3(diatonic, value_0);
        var midi = PitchMath_getInstance().dv(diatonic, alt);
        var _unary__edvuaz_1 = noteCounter;
        noteCounter = _unary__edvuaz_1 + 1 | 0;
        notes.e(new DetectedNote('p' + pageIndex + 'n' + _unary__edvuaz_1, pageIndex, si_6, clef, midi, PitchMath_getInstance().ev(diatonic, alt), PitchMath_getInstance().fv(diatonic), c_0.li_1, c_0.hi_1.gv(), c_0.ii_1, step, measure, stemOf(this, noLines, c_0.hi_1, g_2.nj(), g_2.kj_1)));
      }
      var tmp8_safe_receiver = maxOrNull(lastInBar.i1());
      if (tmp8_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        var tmp0_safe_receiver_0 = maxOrNull_0(barlines);
        var tmp_22;
        if (tmp0_safe_receiver_0 == null) {
          tmp_22 = null;
        } else {
          // Inline function 'kotlin.takeIf' call
          var tmp_23;
          if (tmp0_safe_receiver_0 > g_2.jj_1 - 3 * g_2.nj()) {
            tmp_23 = tmp0_safe_receiver_0;
          } else {
            tmp_23 = null;
          }
          tmp_22 = tmp_23;
        }
        var tmp1_elvis_lhs_0 = tmp_22;
        var endX = tmp1_elvis_lhs_0 == null ? g_2.jj_1 : tmp1_elvis_lhs_0;
        var tmp7 = to(sysIndex, posInSystem);
        // Inline function 'kotlin.collections.filter' call
        var tmp0_2 = getValue(lastInBar, tmp8_safe_receiver).k1();
        // Inline function 'kotlin.collections.filterTo' call
        var destination_12 = ArrayList_init_$Create$();
        var _iterator__ex2g4s_25 = tmp0_2.j();
        while (_iterator__ex2g4s_25.k()) {
          var element_10 = _iterator__ex2g4s_25.l();
          // Inline function 'kotlin.collections.component2' call
          var v_1 = element_10.e1();
          if (Ties_instance.hv(noLines, bin, g_2, v_1.gc_1.hi_1, endX, v_1.gc_1.gi_1)) {
            destination_12.e(element_10);
          }
        }
        // Inline function 'kotlin.collections.associate' call
        var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(destination_12, 10)), 16);
        // Inline function 'kotlin.collections.associateTo' call
        var destination_13 = LinkedHashMap_init_$Create$_0(capacity);
        var _iterator__ex2g4s_26 = destination_12.j();
        while (_iterator__ex2g4s_26.k()) {
          var element_11 = _iterator__ex2g4s_26.l();
          // Inline function 'kotlin.collections.component1' call
          var d = element_11.d1();
          // Inline function 'kotlin.collections.component2' call
          var v_2 = element_11.e1();
          // Inline function 'kotlin.collections.plusAssign' call
          var pair = to(d, v_2.hc_1);
          destination_13.b3(pair.gc_1, pair.hc_1);
        }
        // Inline function 'kotlin.collections.set' call
        tiedOn.b3(tmp7, destination_13);
      }
      // Inline function 'kotlin.collections.buildList' call
      // Inline function 'kotlin.collections.buildListInternal' call
      // Inline function 'kotlin.apply' call
      var this_6 = ArrayList_init_$Create$();
      var tmp0_safe_receiver_1 = header_0.np_1;
      if (tmp0_safe_receiver_1 == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        this_6.e(tmp0_safe_receiver_1.gv());
      }
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_27 = header_0.sp_1.j();
      while (_iterator__ex2g4s_27.k()) {
        var element_12 = _iterator__ex2g4s_27.l();
        this_6.e(element_12.gv());
      }
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_28 = header_0.tp_1.j();
      while (_iterator__ex2g4s_28.k()) {
        var element_13 = _iterator__ex2g4s_28.l();
        this_6.e(element_13.gv());
      }
      var headerGlyphs = this_6.l4();
      var tmp_24 = !(header_0.mp_1 == null);
      var tmp_25 = fifthsList.n(si_6);
      var tmp_26 = toList_0(g_2.hj_1);
      var tmp_27 = g_2.ij_1;
      var tmp_28 = g_2.jj_1;
      var tmp_29 = g_2.nj();
      var tmp_30 = header_0.up_1;
      // Inline function 'kotlin.collections.mapNotNull' call
      // Inline function 'kotlin.collections.mapNotNullTo' call
      var destination_14 = ArrayList_init_$Create$();
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_29 = candidates_0.j();
      while (_iterator__ex2g4s_29.k()) {
        var element_14 = _iterator__ex2g4s_29.l();
        var tmp0_safe_receiver_2 = element_14.mi_1;
        var tmp0_safe_receiver_3 = tmp0_safe_receiver_2 == null ? null : tmp0_safe_receiver_2.gv();
        if (tmp0_safe_receiver_3 == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          destination_14.e(tmp0_safe_receiver_3);
        }
      }
      staves.e(new DetectedStaff(si_6, sysIndex, posInSystem, clef, tmp_24, octaveShift, tmp_25, tmp_26, tmp_27, tmp_28, tmp_29, g_2.kj_1, barlines, tmp_30, headerGlyphs, destination_14, keyReadings.n(si_6).hc_1));
    }
    progress(0.98);
    var confidence = computeConfidence(this, staves, notes, stats, warnings);
    if (notes.o()) {
      warnings.e('No noteheads found');
    }
    if (skewed) {
      var w = image.ln_1;
      var h = image.mn_1;
      var inductionVariable_1 = 0;
      var last_1 = notes.m() - 1 | 0;
      if (inductionVariable_1 <= last_1)
        do {
          var i_0 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          notes.c3(i_0, notes.n(i_0).js(VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, analyze$backRect(slope, w, h, notes.n(i_0).tq_1)));
        }
         while (inductionVariable_1 <= last_1);
      var inductionVariable_2 = 0;
      var last_2 = staves.m() - 1 | 0;
      if (inductionVariable_2 <= last_2)
        do {
          var i_1 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          var st = staves.n(i_1);
          var midX = (st.vl_1 + st.wl_1) / 2.0;
          // Inline function 'kotlin.collections.map' call
          var this_7 = st.ul_1;
          // Inline function 'kotlin.collections.mapTo' call
          var destination_15 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_7, 10));
          var _iterator__ex2g4s_30 = this_7.j();
          while (_iterator__ex2g4s_30.k()) {
            var item_8 = _iterator__ex2g4s_30.l();
            var tmp$ret$107 = analyze$back(slope, w, h, midX, item_8).hc_1;
            destination_15.e(tmp$ret$107);
          }
          var tmp_31 = destination_15;
          var tmp_32 = analyze$back(slope, w, h, st.vl_1, st.jq()).gc_1;
          var tmp_33 = analyze$back(slope, w, h, st.wl_1, st.jq()).gc_1;
          // Inline function 'kotlin.collections.map' call
          var this_8 = st.zl_1;
          // Inline function 'kotlin.collections.mapTo' call
          var destination_16 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_8, 10));
          var _iterator__ex2g4s_31 = this_8.j();
          while (_iterator__ex2g4s_31.k()) {
            var item_9 = _iterator__ex2g4s_31.l();
            var tmp$ret$110 = analyze$back(slope, w, h, item_9, st.jq()).gc_1;
            destination_16.e(tmp$ret$110);
          }
          var tmp_34 = destination_16;
          var tmp_35 = analyze$back(slope, w, h, st.am_1, st.jq()).gc_1;
          // Inline function 'kotlin.collections.map' call
          var this_9 = st.bm_1;
          // Inline function 'kotlin.collections.mapTo' call
          var destination_17 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_9, 10));
          var _iterator__ex2g4s_32 = this_9.j();
          while (_iterator__ex2g4s_32.k()) {
            var item_10 = _iterator__ex2g4s_32.l();
            var tmp$ret$113 = analyze$backRect(slope, w, h, item_10);
            destination_17.e(tmp$ret$113);
          }
          var tmp_36 = destination_17;
          // Inline function 'kotlin.collections.map' call
          var this_10 = st.cm_1;
          // Inline function 'kotlin.collections.mapTo' call
          var destination_18 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_10, 10));
          var _iterator__ex2g4s_33 = this_10.j();
          while (_iterator__ex2g4s_33.k()) {
            var item_11 = _iterator__ex2g4s_33.l();
            var tmp$ret$116 = analyze$backRect(slope, w, h, item_11);
            destination_18.e(tmp$ret$116);
          }
          staves.c3(i_1, st.ns(VOID, VOID, VOID, VOID, VOID, VOID, VOID, tmp_31, tmp_32, tmp_33, VOID, VOID, tmp_34, tmp_35, tmp_36, destination_18));
        }
         while (inductionVariable_2 <= last_2);
    }
    return new PageAnalysis(pageIndex, image.ln_1, image.mn_1, 18, staves, notes, confidence, warnings, clock.ou(), skewed ? slope : 0.0);
  };
  protoOf(OmrEngine).iv = function (image, pageIndex, progress, isCancelled, $super) {
    var tmp;
    if (progress === VOID) {
      tmp = OmrEngine$analyze$lambda;
    } else {
      tmp = progress;
    }
    progress = tmp;
    var tmp_0;
    if (isCancelled === VOID) {
      tmp_0 = OmrEngine$analyze$lambda_0;
    } else {
      tmp_0 = isCancelled;
    }
    isCancelled = tmp_0;
    return $super === VOID ? this.iu(image, pageIndex, progress, isCancelled) : $super.iu.call(this, image, pageIndex, progress, isCancelled);
  };
  function Run(text, x, y, size, width) {
    width = width === VOID ? 0.0 : width;
    this.jv_1 = text;
    this.kv_1 = x;
    this.lv_1 = y;
    this.mv_1 = size;
    this.nv_1 = width;
  }
  protoOf(Run).toString = function () {
    return 'Run(text=' + this.jv_1 + ', x=' + this.kv_1 + ', y=' + this.lv_1 + ', size=' + this.mv_1 + ', width=' + this.nv_1 + ')';
  };
  protoOf(Run).hashCode = function () {
    var result = getStringHashCode(this.jv_1);
    result = imul(result, 31) + getNumberHashCode(this.kv_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.lv_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.mv_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.nv_1) | 0;
    return result;
  };
  protoOf(Run).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Run))
      return false;
    var tmp0_other_with_cast = other instanceof Run ? other : THROW_CCE();
    if (!(this.jv_1 === tmp0_other_with_cast.jv_1))
      return false;
    if (!equals(this.kv_1, tmp0_other_with_cast.kv_1))
      return false;
    if (!equals(this.lv_1, tmp0_other_with_cast.lv_1))
      return false;
    if (!equals(this.mv_1, tmp0_other_with_cast.mv_1))
      return false;
    if (!equals(this.nv_1, tmp0_other_with_cast.nv_1))
      return false;
    return true;
  };
  function Line(text, x, y, size) {
    this.um_1 = text;
    this.vm_1 = x;
    this.wm_1 = y;
    this.xm_1 = size;
  }
  protoOf(Line).ov = function (text, x, y, size) {
    return new Line(text, x, y, size);
  };
  protoOf(Line).gn = function (text, x, y, size, $super) {
    text = text === VOID ? this.um_1 : text;
    x = x === VOID ? this.vm_1 : x;
    y = y === VOID ? this.wm_1 : y;
    size = size === VOID ? this.xm_1 : size;
    return $super === VOID ? this.ov(text, x, y, size) : $super.ov.call(this, text, x, y, size);
  };
  protoOf(Line).toString = function () {
    return 'Line(text=' + this.um_1 + ', x=' + this.vm_1 + ', y=' + this.wm_1 + ', size=' + this.xm_1 + ')';
  };
  protoOf(Line).hashCode = function () {
    var result = getStringHashCode(this.um_1);
    result = imul(result, 31) + getNumberHashCode(this.vm_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.wm_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.xm_1) | 0;
    return result;
  };
  protoOf(Line).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Line))
      return false;
    var tmp0_other_with_cast = other instanceof Line ? other : THROW_CCE();
    if (!(this.um_1 === tmp0_other_with_cast.um_1))
      return false;
    if (!equals(this.vm_1, tmp0_other_with_cast.vm_1))
      return false;
    if (!equals(this.wm_1, tmp0_other_with_cast.wm_1))
      return false;
    if (!equals(this.xm_1, tmp0_other_with_cast.xm_1))
      return false;
    return true;
  };
  function sam$kotlin_Comparator$0_8(function_0) {
    this.pv_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_8).cd = function (a, b) {
    return this.pv_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_8).compare = function (a, b) {
    return this.cd(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_8).h2 = function () {
    return this.pv_1;
  };
  protoOf(sam$kotlin_Comparator$0_8).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.h2(), other.h2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_8).hashCode = function () {
    return hashCode(this.h2());
  };
  function lines$flush(block, out) {
    if (block._v.o())
      return Unit_instance;
    var sb = StringBuilder_init_$Create$();
    var end = -Infinity;
    var _iterator__ex2g4s = block._v.j();
    while (_iterator__ex2g4s.k()) {
      var r = _iterator__ex2g4s.l();
      var tmp;
      var tmp_0;
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(sb) > 0) {
        tmp_0 = r.kv_1 - end > r.mv_1 * 0.22;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = !endsWith(sb, ' ');
      } else {
        tmp = false;
      }
      if (tmp) {
        sb.f7(_Char___init__impl__6a9atx(32));
      }
      sb.e7(r.jv_1);
      end = r.kv_1 + (r.nv_1 > 0.0 ? r.nv_1 : r.jv_1.length * r.mv_1 * 0.5);
    }
    // Inline function 'kotlin.text.trim' call
    var this_0 = Regex_init_$Create$('\\s+').s9(sb.toString(), ' ');
    var text = toString_0(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(text) > 0) {
      var tmp_1 = first(block._v).kv_1;
      // Inline function 'kotlin.collections.minOf' call
      var iterator = block._v.j();
      if (!iterator.k())
        throw NoSuchElementException_init_$Create$();
      var minValue = iterator.l().lv_1;
      while (iterator.k()) {
        var v = iterator.l().lv_1;
        // Inline function 'kotlin.comparisons.minOf' call
        var a = minValue;
        minValue = Math.min(a, v);
      }
      var tmp_2 = minValue;
      // Inline function 'kotlin.collections.maxOf' call
      var iterator_0 = block._v.j();
      if (!iterator_0.k())
        throw NoSuchElementException_init_$Create$();
      var maxValue = iterator_0.l().mv_1;
      while (iterator_0.k()) {
        var v_0 = iterator_0.l().mv_1;
        // Inline function 'kotlin.comparisons.maxOf' call
        var a_0 = maxValue;
        maxValue = Math.max(a_0, v_0);
      }
      var tmp$ret$10 = maxValue;
      out.e(new Line(text, tmp_1, tmp_2, tmp$ret$10));
    }
    block._v = ArrayList_init_$Create$();
  }
  function PdfText$lines$lambda(it) {
    return it.lv_1;
  }
  function PdfText$lines$lambda_0(it) {
    return it.kv_1;
  }
  function PdfText$lines$lambda_1(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = a.kv_1;
    var tmp$ret$1 = b.kv_1;
    return compareValues(tmp, tmp$ret$1);
  }
  function PdfText$lines$lambda_2(it) {
    return it.wm_1;
  }
  function PdfText$lines$lambda_3(it) {
    return it.vm_1;
  }
  function PdfText() {
  }
  protoOf(PdfText).en = function (runs) {
    if (runs.o())
      return emptyList();
    var out = ArrayList_init_$Create$();
    var tmp = PdfText$lines$lambda;
    var rest = sortedWith(runs, compareBy([tmp, PdfText$lines$lambda_0]));
    var i = 0;
    while (i < rest.m()) {
      var group = ArrayList_init_$Create$();
      group.e(rest.n(i));
      var j = i + 1 | 0;
      $l$loop: while (j < rest.m()) {
        var tmp0 = rest.n(j).mv_1;
        // Inline function 'kotlin.math.max' call
        var b = group.n(0).mv_1;
        var tol = Math.max(tmp0, b) * 0.34;
        // Inline function 'kotlin.math.abs' call
        var x = rest.n(j).lv_1 - group.n(0).lv_1;
        var tmp_0 = Math.abs(x);
        // Inline function 'kotlin.math.max' call
        if (tmp_0 > Math.max(2.0, tol))
          break $l$loop;
        group.e(rest.n(j));
        j = j + 1 | 0;
      }
      i = j;
      var block = {_v: ArrayList_init_$Create$()};
      var prevEnd = -Infinity;
      // Inline function 'kotlin.collections.sortedBy' call
      // Inline function 'kotlin.comparisons.compareBy' call
      var tmp_1 = PdfText$lines$lambda_1;
      var tmp$ret$3 = new sam$kotlin_Comparator$0_8(tmp_1);
      var _iterator__ex2g4s = sortedWith(group, tmp$ret$3).j();
      while (_iterator__ex2g4s.k()) {
        var r = _iterator__ex2g4s.l();
        var tmp_2;
        // Inline function 'kotlin.collections.isNotEmpty' call
        if (!block._v.o()) {
          var tmp9 = r.mv_1;
          // Inline function 'kotlin.math.max' call
          var b_0 = last(block._v).mv_1;
          var tmp_3 = Math.max(tmp9, b_0);
          var tmp11 = r.mv_1;
          // Inline function 'kotlin.math.min' call
          var b_1 = last(block._v).mv_1;
          tmp_2 = tmp_3 > Math.min(tmp11, b_1) * 1.35;
        } else {
          tmp_2 = false;
        }
        var sizeJump = tmp_2;
        var tmp_4;
        // Inline function 'kotlin.collections.isNotEmpty' call
        if (!block._v.o()) {
          tmp_4 = r.kv_1 - prevEnd > r.mv_1 * 1.2 || sizeJump;
        } else {
          tmp_4 = false;
        }
        if (tmp_4) {
          lines$flush(block, out);
        }
        block._v.e(r);
        prevEnd = r.kv_1 + (r.nv_1 > 0.0 ? r.nv_1 : r.jv_1.length * r.mv_1 * 0.5);
      }
      lines$flush(block, out);
    }
    var tmp_5 = PdfText$lines$lambda_2;
    return sortedWith(out, compareBy([tmp_5, PdfText$lines$lambda_3]));
  };
  var PdfText_instance;
  function PdfText_getInstance() {
    return PdfText_instance;
  }
  function AccidentalTracker(fifths) {
    this.yu_1 = fifths;
    this.zu_1 = -1;
    this.av_1 = HashMap_init_$Create$();
  }
  protoOf(AccidentalTracker).bv = function (measure, diatonic, printed) {
    if (!(measure === this.zu_1)) {
      this.zu_1 = measure;
      this.av_1.t4();
    }
    if (!printed.equals(Accidental_NONE_getInstance())) {
      var alt = PitchMath_getInstance().qv(printed);
      // Inline function 'kotlin.collections.set' call
      this.av_1.b3(diatonic, alt);
      return alt;
    }
    var tmp0_elvis_lhs = this.av_1.h1(diatonic);
    return tmp0_elvis_lhs == null ? PitchMath_getInstance().sv(this.yu_1, PitchMath_getInstance().rv(diatonic)) : tmp0_elvis_lhs;
  };
  protoOf(AccidentalTracker).cv = function (diatonic) {
    return this.av_1.f1(diatonic);
  };
  function PitchMath() {
    PitchMath_instance = this;
    this.qu_1 = 21;
    this.ru_1 = 108;
    this.su_1 = 'CDEFGAB';
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.tu_1 = new Int32Array([0, 2, 4, 5, 7, 9, 11]);
    this.uu_1 = 'FCGDAEB';
    this.vu_1 = 'BEADGCF';
    var tmp_0 = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp_0.wu_1 = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  }
  protoOf(PitchMath).tv = function (clef) {
    var tmp;
    switch (clef.m1_1) {
      case 0:
        tmp = 34;
        break;
      case 1:
        tmp = 22;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  };
  protoOf(PitchMath).xu = function (clef, step, octaveShift) {
    return (this.tv(clef) + imul(7, octaveShift) | 0) + step | 0;
  };
  protoOf(PitchMath).rv = function (diatonic) {
    return charSequenceGet('CDEFGAB', floorMod(diatonic, 7));
  };
  protoOf(PitchMath).fv = function (diatonic) {
    return floorDiv(diatonic, 7);
  };
  protoOf(PitchMath).sv = function (fifths, letter) {
    var tmp;
    var tmp_0;
    if (fifths > 0) {
      // Inline function 'kotlin.let' call
      var it = indexOf('FCGDAEB', letter);
      tmp_0 = 0 <= it ? it < fifths : false;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = 1;
    } else {
      var tmp_1;
      if (fifths < 0) {
        // Inline function 'kotlin.let' call
        var it_0 = indexOf('BEADGCF', letter);
        tmp_1 = 0 <= it_0 ? it_0 < (-fifths | 0) : false;
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp = -1;
      } else {
        tmp = 0;
      }
    }
    return tmp;
  };
  protoOf(PitchMath).qv = function (accidental) {
    var tmp;
    switch (accidental.m1_1) {
      case 1:
        tmp = 1;
        break;
      case 4:
        tmp = 2;
        break;
      case 2:
        tmp = -1;
        break;
      case 5:
        tmp = -2;
        break;
      case 3:
      case 0:
        tmp = 0;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  };
  protoOf(PitchMath).dv = function (diatonic, alteration) {
    return (imul(this.fv(diatonic) + 1 | 0, 12) + this.tu_1[floorMod(diatonic, 7)] | 0) + alteration | 0;
  };
  protoOf(PitchMath).ev = function (diatonic, alteration) {
    var acc;
    switch (alteration) {
      case -2:
        acc = 'bb';
        break;
      case -1:
        acc = 'b';
        break;
      case 1:
        acc = '#';
        break;
      case 2:
        acc = 'x';
        break;
      default:
        acc = '';
        break;
    }
    return toString_1(this.rv(diatonic)) + acc + this.fv(diatonic);
  };
  protoOf(PitchMath).uv = function (midi) {
    return coerceIn(midi, 21, 108);
  };
  protoOf(PitchMath).vv = function (midi, a4Hz) {
    // Inline function 'kotlin.math.ln' call
    // Inline function 'kotlin.math.exp' call
    var x = Math.log(2.0) * (midi - 69 | 0) / 12.0;
    return a4Hz * Math.exp(x);
  };
  var PitchMath_instance;
  function PitchMath_getInstance() {
    if (PitchMath_instance == null)
      new PitchMath();
    return PitchMath_instance;
  }
  function GrayImage(width, height, pixels) {
    this.ln_1 = width;
    this.mn_1 = height;
    this.nn_1 = pixels;
    // Inline function 'kotlin.require' call
    if (!(this.nn_1.length === imul(this.ln_1, this.mn_1))) {
      var message = 'pixel buffer size mismatch';
      throw IllegalArgumentException_init_$Create$(toString_0(message));
    }
  }
  protoOf(GrayImage).on = function (x, y) {
    return this.nn_1[imul(y, this.ln_1) + x | 0] & 255;
  };
  function Companion_9() {
  }
  protoOf(Companion_9).ju = function (image, threshold) {
    var out = new Int8Array(imul(image.ln_1, image.mn_1));
    var src = image.nn_1;
    var inductionVariable = 0;
    var last = src.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if ((src[i] & 255) < threshold) {
          out[i] = 1;
        }
      }
       while (inductionVariable <= last);
    return new BinaryImage(image.ln_1, image.mn_1, out);
  };
  var Companion_instance_9;
  function Companion_getInstance_9() {
    return Companion_instance_9;
  }
  function BinaryImage(width, height, ink) {
    this.cj_1 = width;
    this.dj_1 = height;
    this.ej_1 = ink;
  }
  protoOf(BinaryImage).wj = function () {
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$1 = this.ej_1.slice();
    return new BinaryImage(this.cj_1, this.dj_1, tmp$ret$1);
  };
  protoOf(BinaryImage).st = function (x, y) {
    // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
    if (!!(this.ej_1[imul(y, this.cj_1) + x | 0] === 0))
      return 0;
    var top = y;
    $l$loop: while (true) {
      var tmp;
      if (top > 0) {
        // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
        var y_0 = top - 1 | 0;
        tmp = !(this.ej_1[imul(y_0, this.cj_1) + x | 0] === 0);
      } else {
        tmp = false;
      }
      if (!tmp) {
        break $l$loop;
      }
      top = top - 1 | 0;
    }
    var bottom = y;
    $l$loop_0: while (true) {
      var tmp_0;
      if (bottom < (this.dj_1 - 1 | 0)) {
        // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
        var y_1 = bottom + 1 | 0;
        tmp_0 = !(this.ej_1[imul(y_1, this.cj_1) + x | 0] === 0);
      } else {
        tmp_0 = false;
      }
      if (!tmp_0) {
        break $l$loop_0;
      }
      bottom = bottom + 1 | 0;
    }
    return (bottom - top | 0) + 1 | 0;
  };
  protoOf(BinaryImage).rt = function (x, y) {
    // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
    if (!!(this.ej_1[imul(y, this.cj_1) + x | 0] === 0))
      return 0;
    var l = x;
    $l$loop: while (true) {
      var tmp;
      if (l > 0) {
        // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
        var x_0 = l - 1 | 0;
        tmp = !(this.ej_1[imul(y, this.cj_1) + x_0 | 0] === 0);
      } else {
        tmp = false;
      }
      if (!tmp) {
        break $l$loop;
      }
      l = l - 1 | 0;
    }
    var r = x;
    $l$loop_0: while (true) {
      var tmp_0;
      if (r < (this.cj_1 - 1 | 0)) {
        // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
        var x_1 = r + 1 | 0;
        tmp_0 = !(this.ej_1[imul(y, this.cj_1) + x_1 | 0] === 0);
      } else {
        tmp_0 = false;
      }
      if (!tmp_0) {
        break $l$loop_0;
      }
      r = r + 1 | 0;
    }
    return (r - l | 0) + 1 | 0;
  };
  function IntRect(x0, y0, x1, y1) {
    this.bi_1 = x0;
    this.ci_1 = y0;
    this.di_1 = x1;
    this.ei_1 = y1;
  }
  protoOf(IntRect).wi = function () {
    return (this.di_1 - this.bi_1 | 0) + 1 | 0;
  };
  protoOf(IntRect).xi = function () {
    return (this.ei_1 - this.ci_1 | 0) + 1 | 0;
  };
  protoOf(IntRect).gv = function () {
    return new PxRect(this.bi_1, this.ci_1, this.di_1 + 1 | 0, this.ei_1 + 1 | 0);
  };
  protoOf(IntRect).tj = function (o, pad) {
    return (this.bi_1 - pad | 0) <= o.di_1 && (this.di_1 + pad | 0) >= o.bi_1 && (this.ci_1 - pad | 0) <= o.ei_1 && (this.ei_1 + pad | 0) >= o.ci_1;
  };
  protoOf(IntRect).uj = function (o) {
    var tmp0 = this.bi_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = o.bi_1;
    var tmp = Math.min(tmp0, b);
    var tmp2 = this.ci_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_0 = o.ci_1;
    var tmp_0 = Math.min(tmp2, b_0);
    var tmp4 = this.di_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b_1 = o.di_1;
    var tmp_1 = Math.max(tmp4, b_1);
    var tmp6 = this.ei_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b_2 = o.ei_1;
    var tmp$ret$3 = Math.max(tmp6, b_2);
    return new IntRect(tmp, tmp_0, tmp_1, tmp$ret$3);
  };
  protoOf(IntRect).toString = function () {
    return 'IntRect(x0=' + this.bi_1 + ', y0=' + this.ci_1 + ', x1=' + this.di_1 + ', y1=' + this.ei_1 + ')';
  };
  protoOf(IntRect).hashCode = function () {
    var result = this.bi_1;
    result = imul(result, 31) + this.ci_1 | 0;
    result = imul(result, 31) + this.di_1 | 0;
    result = imul(result, 31) + this.ei_1 | 0;
    return result;
  };
  protoOf(IntRect).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof IntRect))
      return false;
    var tmp0_other_with_cast = other instanceof IntRect ? other : THROW_CCE();
    if (!(this.bi_1 === tmp0_other_with_cast.bi_1))
      return false;
    if (!(this.ci_1 === tmp0_other_with_cast.ci_1))
      return false;
    if (!(this.di_1 === tmp0_other_with_cast.di_1))
      return false;
    if (!(this.ei_1 === tmp0_other_with_cast.ei_1))
      return false;
    return true;
  };
  function Component(x0, y0, x1, y1, area, sumX, sumY, touchesBoundary) {
    this.ni_1 = x0;
    this.oi_1 = y0;
    this.pi_1 = x1;
    this.qi_1 = y1;
    this.ri_1 = area;
    this.si_1 = sumX;
    this.ti_1 = sumY;
    this.ui_1 = touchesBoundary;
    this.vi_1 = ArrayList_init_$Create$_0(1);
  }
  protoOf(Component).wi = function () {
    return (this.pi_1 - this.ni_1 | 0) + 1 | 0;
  };
  protoOf(Component).xi = function () {
    return (this.qi_1 - this.oi_1 | 0) + 1 | 0;
  };
  protoOf(Component).xt = function () {
    return this.si_1.f2() / this.ri_1;
  };
  protoOf(Component).sj = function () {
    return new IntRect(this.ni_1, this.oi_1, this.pi_1, this.qi_1);
  };
  protoOf(Component).wj = function () {
    // Inline function 'kotlin.also' call
    var this_0 = new Component(this.ni_1, this.oi_1, this.pi_1, this.qi_1, this.ri_1, this.si_1, this.ti_1, this.ui_1);
    this_0.vi_1.p(this.vi_1);
    return this_0;
  };
  protoOf(Component).vj = function (o) {
    var tmp = this;
    var tmp0 = this.ni_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = o.ni_1;
    tmp.ni_1 = Math.min(tmp0, b);
    var tmp_0 = this;
    var tmp2 = this.oi_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var b_0 = o.oi_1;
    tmp_0.oi_1 = Math.min(tmp2, b_0);
    var tmp_1 = this;
    var tmp4 = this.pi_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b_1 = o.pi_1;
    tmp_1.pi_1 = Math.max(tmp4, b_1);
    var tmp_2 = this;
    var tmp6 = this.qi_1;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b_2 = o.qi_1;
    tmp_2.qi_1 = Math.max(tmp6, b_2);
    this.ri_1 = this.ri_1 + o.ri_1 | 0;
    this.si_1 = this.si_1.s1(o.si_1);
    this.ti_1 = this.ti_1.s1(o.ti_1);
    this.ui_1 = this.ui_1 || o.ui_1;
    this.vi_1.p(o.vi_1);
  };
  function flood($this, start, rx0, ry0, rx1, ry1, visited, eight, maxArea, isSet) {
    var sp = 0;
    var tmp = $this.qj_1;
    var _unary__edvuaz = sp;
    sp = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = start;
    visited[start] = 1;
    var c = new Component(2147483647, 2147483647, -2147483648, -2147483648, 0, new Long(0, 0), new Long(0, 0), false);
    c.vi_1.e(start);
    while (sp > 0) {
      var tmp_0 = $this.qj_1;
      sp = sp - 1 | 0;
      var i = tmp_0[sp];
      var x = i % $this.oj_1 | 0;
      var y = i / $this.oj_1 | 0;
      c.ri_1 = c.ri_1 + 1 | 0;
      c.si_1 = c.si_1.s1(toLong(x));
      c.ti_1 = c.ti_1.s1(toLong(y));
      if (x < c.ni_1)
        c.ni_1 = x;
      if (x > c.pi_1)
        c.pi_1 = x;
      if (y < c.oi_1)
        c.oi_1 = y;
      if (y > c.qi_1)
        c.qi_1 = y;
      if (x === rx0 || x === rx1 || y === ry0 || y === ry1)
        c.ui_1 = true;
      var dxs = eight ? Companion_getInstance_10().yv_1 : Companion_getInstance_10().wv_1;
      var dys = eight ? Companion_getInstance_10().zv_1 : Companion_getInstance_10().xv_1;
      var inductionVariable = 0;
      var last = dxs.length - 1 | 0;
      if (inductionVariable <= last)
        $l$loop_0: do {
          var k = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var nx = x + dxs[k] | 0;
          var ny = y + dys[k] | 0;
          if (nx < rx0 || nx > rx1 || ny < ry0 || ny > ry1)
            continue $l$loop_0;
          var ni = imul(ny, $this.oj_1) + nx | 0;
          if (!(visited[ni] === 0) || !isSet(ni))
            continue $l$loop_0;
          visited[ni] = 1;
          if (sp === $this.qj_1.length)
            $this.qj_1 = copyOf($this.qj_1, imul($this.qj_1.length, 2));
          var tmp_1 = $this.qj_1;
          var _unary__edvuaz_0 = sp;
          sp = _unary__edvuaz_0 + 1 | 0;
          tmp_1[_unary__edvuaz_0] = ni;
        }
         while (inductionVariable <= last);
    }
    return c;
  }
  function Companion_10() {
    Companion_instance_10 = this;
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.wv_1 = new Int32Array([1, -1, 0, 0]);
    var tmp_0 = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_0.xv_1 = new Int32Array([0, 0, 1, -1]);
    var tmp_1 = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_1.yv_1 = new Int32Array([1, -1, 0, 0, 1, 1, -1, -1]);
    var tmp_2 = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_2.zv_1 = new Int32Array([0, 0, 1, -1, 1, -1, 1, -1]);
  }
  var Companion_instance_10;
  function Companion_getInstance_10() {
    if (Companion_instance_10 == null)
      new Companion_10();
    return Companion_instance_10;
  }
  function ComponentLabeler(width, height) {
    Companion_getInstance_10();
    this.oj_1 = width;
    this.pj_1 = height;
    this.qj_1 = new Int32Array(65536);
  }
  protoOf(ComponentLabeler).yt = function (region, visited, eightConnected, maxArea, isSet) {
    var out = ArrayList_init_$Create$();
    var rx0 = coerceAtLeast(region.bi_1, 0);
    var ry0 = coerceAtLeast(region.ci_1, 0);
    var rx1 = coerceAtMost(region.di_1, this.oj_1 - 1 | 0);
    var ry1 = coerceAtMost(region.ei_1, this.pj_1 - 1 | 0);
    if (rx0 > rx1 || ry0 > ry1)
      return out;
    var inductionVariable = ry0;
    if (inductionVariable <= ry1)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var row = imul(y, this.oj_1);
        var inductionVariable_0 = rx0;
        if (inductionVariable_0 <= rx1)
          $l$loop: do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var i = row + x | 0;
            if (!(visited[i] === 0) || !isSet(i))
              continue $l$loop;
            out.e(flood(this, i, rx0, ry0, rx1, ry1, visited, eightConnected, maxArea, isSet));
          }
           while (!(x === rx1));
      }
       while (!(y === ry1));
    return out;
  };
  protoOf(ComponentLabeler).rj = function (region, visited, eightConnected, maxArea, isSet, $super) {
    maxArea = maxArea === VOID ? 2147483647 : maxArea;
    return $super === VOID ? this.yt(region, visited, eightConnected, maxArea, isSet) : $super.yt.call(this, region, visited, eightConnected, maxArea, isSet);
  };
  function clearRegion(buf, width, height, r) {
    var x0 = coerceAtLeast(r.bi_1, 0);
    var x1 = coerceAtMost(r.di_1, width - 1 | 0);
    var inductionVariable = coerceAtLeast(r.ci_1, 0);
    var last = coerceAtMost(r.ei_1, height - 1 | 0);
    if (inductionVariable <= last)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        fill(buf, 0, imul(y, width) + x0 | 0, (imul(y, width) + x1 | 0) + 1 | 0);
      }
       while (!(y === last));
  }
  function componentMask(img, c) {
    var w = c.wi();
    var h = c.xi();
    var mask = new Int8Array(imul(w, h));
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = imul(w, h);
    var tmp$ret$0 = Math.max(64, b);
    var stack = new Int32Array(tmp$ret$0);
    var _iterator__ex2g4s = c.vi_1.j();
    $l$loop_0: while (_iterator__ex2g4s.k()) {
      var seed = _iterator__ex2g4s.l();
      var sx = (seed % img.cj_1 | 0) - c.ni_1 | 0;
      var sy = (seed / img.cj_1 | 0) - c.oi_1 | 0;
      if (!(0 <= sx ? sx < w : false) || !(0 <= sy ? sy < h : false))
        continue $l$loop_0;
      if (!(mask[imul(sy, w) + sx | 0] === 0))
        continue $l$loop_0;
      mask[imul(sy, w) + sx | 0] = 1;
      var sp = 0;
      var _unary__edvuaz = sp;
      sp = _unary__edvuaz + 1 | 0;
      stack[_unary__edvuaz] = imul(sy, w) + sx | 0;
      while (sp > 0) {
        sp = sp - 1 | 0;
        var i = stack[sp];
        var x = i % w | 0;
        var y = i / w | 0;
        var inductionVariable = -1;
        if (inductionVariable <= 1)
          do {
            var dy = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var inductionVariable_0 = -1;
            if (inductionVariable_0 <= 1)
              $l$loop_4: do {
                var dx = inductionVariable_0;
                inductionVariable_0 = inductionVariable_0 + 1 | 0;
                if (dx === 0 && dy === 0)
                  continue $l$loop_4;
                var nx = x + dx | 0;
                var ny = y + dy | 0;
                if (!(0 <= nx ? nx < w : false) || !(0 <= ny ? ny < h : false))
                  continue $l$loop_4;
                var ni = imul(ny, w) + nx | 0;
                if (!(mask[ni] === 0))
                  continue $l$loop_4;
                var tmp3 = c.ni_1 + nx | 0;
                // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
                var y_0 = c.oi_1 + ny | 0;
                if (!!(img.ej_1[imul(y_0, img.cj_1) + tmp3 | 0] === 0))
                  continue $l$loop_4;
                mask[ni] = 1;
                if (sp < stack.length) {
                  var _unary__edvuaz_0 = sp;
                  sp = _unary__edvuaz_0 + 1 | 0;
                  stack[_unary__edvuaz_0] = ni;
                }
              }
               while (inductionVariable_0 <= 1);
          }
           while (inductionVariable <= 1);
      }
    }
    return mask;
  }
  function LineBand(y0, y1, x0, x1) {
    this.aw_1 = y0;
    this.bw_1 = y1;
    this.cw_1 = x0;
    this.dw_1 = x1;
  }
  protoOf(LineBand).ew = function () {
    return (this.aw_1 + this.bw_1 | 0) / 2.0;
  };
  protoOf(LineBand).fw = function () {
    return (this.bw_1 - this.aw_1 | 0) + 1 | 0;
  };
  protoOf(LineBand).a = function () {
    return (this.dw_1 - this.cw_1 | 0) + 1 | 0;
  };
  protoOf(LineBand).toString = function () {
    return 'LineBand(y0=' + this.aw_1 + ', y1=' + this.bw_1 + ', x0=' + this.cw_1 + ', x1=' + this.dw_1 + ')';
  };
  protoOf(LineBand).hashCode = function () {
    var result = this.aw_1;
    result = imul(result, 31) + this.bw_1 | 0;
    result = imul(result, 31) + this.cw_1 | 0;
    result = imul(result, 31) + this.dw_1 | 0;
    return result;
  };
  protoOf(LineBand).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof LineBand))
      return false;
    var tmp0_other_with_cast = other instanceof LineBand ? other : THROW_CCE();
    if (!(this.aw_1 === tmp0_other_with_cast.aw_1))
      return false;
    if (!(this.bw_1 === tmp0_other_with_cast.bw_1))
      return false;
    if (!(this.cw_1 === tmp0_other_with_cast.cw_1))
      return false;
    if (!(this.dw_1 === tmp0_other_with_cast.dw_1))
      return false;
    return true;
  };
  function StaffGeometry(lineYs, left, right, lineThickness) {
    this.hj_1 = lineYs;
    this.ij_1 = left;
    this.jj_1 = right;
    this.kj_1 = lineThickness;
    this.lj_1 = 0;
    this.mj_1 = 0;
  }
  protoOf(StaffGeometry).nj = function () {
    return (this.hj_1[4] - this.hj_1[0]) / 4.0;
  };
  protoOf(StaffGeometry).rk = function () {
    return this.hj_1[0];
  };
  protoOf(StaffGeometry).sk = function () {
    return this.hj_1[4];
  };
  protoOf(StaffGeometry).jq = function () {
    return this.hj_1[2];
  };
  protoOf(StaffGeometry).pk = function (y) {
    return (this.jq() - y) / (this.nj() / 2.0);
  };
  function trimBeams($this, bands, rowInk) {
    if (bands.m() < 5)
      return bands;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(bands, 10));
    var _iterator__ex2g4s = bands.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var tmp$ret$0 = item.fw();
      destination.e(tmp$ret$0);
    }
    var usual = sorted(destination).n(bands.m() / 2 | 0);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(bands, 10));
    var _iterator__ex2g4s_0 = bands.j();
    while (_iterator__ex2g4s_0.k()) {
      var item_0 = _iterator__ex2g4s_0.l();
      var tmp$ret$3;
      $l$block_0: {
        if (item_0.fw() <= (imul(2, usual) + 1 | 0)) {
          tmp$ret$3 = item_0;
          break $l$block_0;
        }
        var peak = item_0.aw_1;
        var inductionVariable = item_0.aw_1;
        var last = item_0.bw_1;
        if (inductionVariable <= last)
          do {
            var y = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            if (rowInk[y] > rowInk[peak])
              peak = y;
          }
           while (!(y === last));
        var floor = 0.85 * rowInk[peak];
        var y0 = peak;
        while (y0 > item_0.aw_1 && rowInk[y0 - 1 | 0] >= floor) {
          y0 = y0 - 1 | 0;
        }
        var y1 = peak;
        while (y1 < item_0.bw_1 && rowInk[y1 + 1 | 0] >= floor) {
          y1 = y1 + 1 | 0;
        }
        if (((y1 - y0 | 0) + 1 | 0) > (imul(2, usual) + 1 | 0)) {
          tmp$ret$3 = item_0;
          break $l$block_0;
        }
        var tmp0_safe_receiver = StaffDetector_instance.ku_1;
        if (tmp0_safe_receiver == null)
          null;
        else
          tmp0_safe_receiver('trimmed rows ' + item_0.aw_1 + '-' + item_0.bw_1 + ' to ' + y0 + '-' + y1);
        tmp$ret$3 = new LineBand(y0, y1, item_0.cw_1, item_0.dw_1);
      }
      destination_0.e(tmp$ret$3);
    }
    return destination_0;
  }
  function longestRun($this, bin, y0, y1, maxGap) {
    var best = null;
    var bestLen = 0;
    var runStart = -1;
    var lastInk = -1;
    var inductionVariable = 0;
    var last = bin.cj_1;
    if (inductionVariable < last)
      do {
        var x = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var ink = false;
        var inductionVariable_0 = y0;
        if (inductionVariable_0 <= y1)
          $l$loop: do {
            var y = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
            var y_0 = y;
            if (!(bin.ej_1[imul(y_0, bin.cj_1) + x | 0] === 0)) {
              ink = true;
              break $l$loop;
            }
          }
           while (!(y === y1));
        if (ink) {
          if (runStart < 0)
            runStart = x;
          lastInk = x;
        } else if (runStart >= 0 && (x - lastInk | 0) > maxGap) {
          var len = (lastInk - runStart | 0) + 1 | 0;
          if (len > bestLen) {
            bestLen = len;
            best = to(runStart, lastInk);
          }
          runStart = -1;
        }
      }
       while (inductionVariable < last);
    if (runStart >= 0 && ((lastInk - runStart | 0) + 1 | 0) > bestLen)
      best = to(runStart, lastInk);
    return best;
  }
  function groupIntoStaves($this, bands) {
    var staves = ArrayList_init_$Create$();
    var i = 0;
    while ((i + 4 | 0) < bands.m()) {
      var five = bands.b1(i, i + 5 | 0);
      var tmp = 0;
      var tmp_0 = new Float32Array(4);
      while (tmp < 4) {
        var tmp_1 = tmp;
        tmp_0[tmp_1] = five.n(tmp_1 + 1 | 0).ew() - five.n(tmp_1).ew();
        tmp = tmp + 1 | 0;
      }
      var gaps = tmp_0;
      var mean = average(gaps);
      var tmp_2;
      if (6.0 <= mean ? mean <= 120.0 : false) {
        var tmp$ret$3;
        $l$block: {
          // Inline function 'kotlin.collections.all' call
          var inductionVariable = 0;
          var last = gaps.length;
          while (inductionVariable < last) {
            var element = gaps[inductionVariable];
            inductionVariable = inductionVariable + 1 | 0;
            // Inline function 'kotlin.math.abs' call
            var x = element - mean;
            if (!(Math.abs(x) <= 0.2 * mean)) {
              tmp$ret$3 = false;
              break $l$block;
            }
          }
          tmp$ret$3 = true;
        }
        tmp_2 = tmp$ret$3;
      } else {
        tmp_2 = false;
      }
      var consistent = tmp_2;
      var tmp$ret$4;
      $l$block_1: {
        // Inline function 'kotlin.collections.all' call
        var tmp_3;
        if (isInterface(five, Collection)) {
          tmp_3 = five.o();
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp$ret$4 = true;
          break $l$block_1;
        }
        var _iterator__ex2g4s = five.j();
        while (_iterator__ex2g4s.k()) {
          var element_0 = _iterator__ex2g4s.l();
          var tmp0 = element_0.cw_1;
          // Inline function 'kotlin.comparisons.maxOf' call
          var b = five.n(0).cw_1;
          var ox0 = Math.max(tmp0, b);
          var tmp2 = element_0.dw_1;
          // Inline function 'kotlin.comparisons.minOf' call
          var b_0 = five.n(0).dw_1;
          var ox1 = Math.min(tmp2, b_0);
          var tmp_4 = (ox1 - ox0 | 0) + 1 | 0;
          var tmp4 = element_0.a();
          // Inline function 'kotlin.comparisons.minOf' call
          var b_1 = five.n(0).a();
          if (!(tmp_4 >= Math.min(tmp4, b_1) * 0.8)) {
            tmp$ret$4 = false;
            break $l$block_1;
          }
        }
        tmp$ret$4 = true;
      }
      var overlap = tmp$ret$4;
      if (consistent && overlap) {
        // Inline function 'kotlin.collections.minOf' call
        var iterator = five.j();
        if (!iterator.k())
          throw NoSuchElementException_init_$Create$();
        var minValue = iterator.l().cw_1;
        while (iterator.k()) {
          var v = iterator.l().cw_1;
          if (compareTo(minValue, v) > 0) {
            minValue = v;
          }
        }
        var left = minValue;
        // Inline function 'kotlin.collections.maxOf' call
        var iterator_0 = five.j();
        if (!iterator_0.k())
          throw NoSuchElementException_init_$Create$();
        var maxValue = iterator_0.l().dw_1;
        while (iterator_0.k()) {
          var v_0 = iterator_0.l().dw_1;
          if (compareTo(maxValue, v_0) < 0) {
            maxValue = v_0;
          }
        }
        var right = maxValue;
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(five, 10));
        var _iterator__ex2g4s_0 = five.j();
        while (_iterator__ex2g4s_0.k()) {
          var item = _iterator__ex2g4s_0.l();
          var tmp$ret$15 = item.fw();
          destination.e(tmp$ret$15);
        }
        var thickness = average_0(destination);
        var tmp0_safe_receiver = $this.ku_1;
        if (tmp0_safe_receiver == null)
          null;
        else {
          tmp0_safe_receiver('staff bands ' + joinToString(five, VOID, VOID, VOID, VOID, VOID, StaffDetector$groupIntoStaves$lambda));
        }
        var tmp_5 = 0;
        var tmp_6 = new Float32Array(5);
        while (tmp_5 < 5) {
          var tmp_7 = tmp_5;
          tmp_6[tmp_7] = five.n(tmp_7).ew();
          tmp_5 = tmp_5 + 1 | 0;
        }
        staves.e(new StaffGeometry(tmp_6, left, right, thickness));
        i = i + 5 | 0;
      } else {
        i = i + 1 | 0;
      }
    }
    return staves;
  }
  function detectSmeared$_anonymous_$lines_stzu8s($it, smeared, h, x) {
    // Inline function 'kotlin.collections.count' call
    var count = 0;
    var indexedObject = $it.hj_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var element = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.math.roundToInt' call
      var tmp$ret$0 = roundToInt(element);
      // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
      var y = coerceIn(tmp$ret$0, 0, h - 1 | 0);
      if (!(smeared.ej_1[imul(y, smeared.cj_1) + x | 0] === 0)) {
        count = count + 1 | 0;
      }
    }
    return count;
  }
  function StaffDetector$groupIntoStaves$lambda(it) {
    return '[y' + it.aw_1 + '-' + it.bw_1 + ' x' + it.cw_1 + '-' + it.dw_1 + ']';
  }
  function StaffDetector() {
    this.ku_1 = null;
  }
  protoOf(StaffDetector).gw = function (bin, maxGap) {
    var w = bin.cj_1;
    var h = bin.dj_1;
    var rowInk = new Int32Array(h);
    var inductionVariable = 0;
    if (inductionVariable < h)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var n = 0;
        var row = imul(y, w);
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < w)
          do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (!(bin.ej_1[row + x | 0] === 0)) {
              n = n + 1 | 0;
            }
          }
           while (inductionVariable_0 < w);
        rowInk[y] = n;
      }
       while (inductionVariable < h);
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = w * 0.25;
    var threshold = roundToInt(this_0);
    var bands = ArrayList_init_$Create$();
    var y_0 = 0;
    while (y_0 < h) {
      if (rowInk[y_0] >= threshold) {
        var start = y_0;
        while ((y_0 + 1 | 0) < h && rowInk[y_0 + 1 | 0] >= threshold) {
          y_0 = y_0 + 1 | 0;
        }
        var end = y_0;
        var run = longestRun(this, bin, start, end, maxGap);
        if (!(run == null) && ((run.hc_1 - run.gc_1 | 0) + 1 | 0) >= threshold) {
          bands.e(new LineBand(start, end, run.gc_1, run.hc_1));
          var tmp0_safe_receiver = this.ku_1;
          if (tmp0_safe_receiver == null)
            null;
          else
            tmp0_safe_receiver('line rows ' + start + '-' + end + ' x' + run.gc_1 + '-' + run.hc_1);
        }
      }
      y_0 = y_0 + 1 | 0;
    }
    return groupIntoStaves(this, trimBeams(this, bands, rowInk));
  };
  protoOf(StaffDetector).lu = function (bin, maxGap, $super) {
    maxGap = maxGap === VOID ? 3 : maxGap;
    return $super === VOID ? this.gw(bin, maxGap) : $super.gw.call(this, bin, maxGap);
  };
  protoOf(StaffDetector).mu = function (bin, spread) {
    var w = bin.cj_1;
    var h = bin.dj_1;
    var out = new Int8Array(imul(w, h));
    var inductionVariable = 0;
    if (inductionVariable < h)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var row = imul(y, w);
        var inductionVariable_0 = coerceAtLeast(y - spread | 0, 0);
        var last = coerceAtMost(y + spread | 0, h - 1 | 0);
        if (inductionVariable_0 <= last)
          do {
            var yy = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var src = imul(yy, w);
            var inductionVariable_1 = 0;
            if (inductionVariable_1 < w)
              do {
                var x = inductionVariable_1;
                inductionVariable_1 = inductionVariable_1 + 1 | 0;
                if (!(bin.ej_1[src + x | 0] === 0)) {
                  out[row + x | 0] = 1;
                }
              }
               while (inductionVariable_1 < w);
          }
           while (!(yy === last));
      }
       while (inductionVariable < h);
    var smeared = new BinaryImage(w, h, out);
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = w / 40 | 0;
    var tmp$ret$0 = Math.max(3, b);
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.gw(smeared, tmp$ret$0);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var tmp0 = numberRangeToNumber(item.ij_1, item.jj_1);
      var tmp$ret$2;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var inductionVariable_2 = tmp0.ae_1;
        var last_0 = tmp0.be_1;
        if (inductionVariable_2 <= last_0)
          do {
            var element = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var x_0 = element;
            if (detectSmeared$_anonymous_$lines_stzu8s(item, smeared, h, x_0) >= 4) {
              tmp$ret$2 = element;
              break $l$block;
            }
          }
           while (!(element === last_0));
        tmp$ret$2 = null;
      }
      var tmp0_elvis_lhs = tmp$ret$2;
      var left = tmp0_elvis_lhs == null ? item.ij_1 : tmp0_elvis_lhs;
      var tmp2 = downTo(item.jj_1, left);
      var tmp$ret$4;
      $l$block_0: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var inductionVariable_3 = tmp2.ae_1;
        var last_1 = tmp2.be_1;
        var step = tmp2.ce_1;
        if (step > 0 && inductionVariable_3 <= last_1 || (step < 0 && last_1 <= inductionVariable_3))
          do {
            var element_0 = inductionVariable_3;
            inductionVariable_3 = inductionVariable_3 + step | 0;
            var x_1 = element_0;
            if (detectSmeared$_anonymous_$lines_stzu8s(item, smeared, h, x_1) >= 4) {
              tmp$ret$4 = element_0;
              break $l$block_0;
            }
          }
           while (!(element_0 === last_1));
        tmp$ret$4 = null;
      }
      var tmp1_elvis_lhs = tmp$ret$4;
      var right = tmp1_elvis_lhs == null ? item.jj_1 : tmp1_elvis_lhs;
      var tmp$ret$5 = new StaffGeometry(item.hj_1, left, right, coerceAtLeast_0(item.kj_1 - imul(2, spread), 1.0));
      destination.e(tmp$ret$5);
    }
    return destination;
  };
  protoOf(StaffDetector).pu = function (src, staves) {
    var out = src.wj();
    var w = src.cj_1;
    var h = src.dj_1;
    var _iterator__ex2g4s = staves.j();
    while (_iterator__ex2g4s.k()) {
      var s = _iterator__ex2g4s.l();
      var t = s.kj_1;
      // Inline function 'kotlin.math.roundToInt' call
      var this_0 = t + 2.0;
      var maxRun = roundToInt(this_0);
      var indexedObject = s.hj_1;
      var inductionVariable = 0;
      var last = indexedObject.length;
      while (inductionVariable < last) {
        var ly = indexedObject[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.math.roundToInt' call
        var this_1 = ly - t / 2.0 - 1.0;
        var tmp$ret$1 = roundToInt(this_1);
        var y0 = coerceIn(tmp$ret$1, 0, h - 1 | 0);
        // Inline function 'kotlin.math.roundToInt' call
        var this_2 = ly + t / 2.0 + 1.0;
        var tmp$ret$2 = roundToInt(this_2);
        var y1 = coerceIn(tmp$ret$2, 0, h - 1 | 0);
        var inductionVariable_0 = coerceAtLeast(s.ij_1, 0);
        var last_0 = coerceAtMost(s.jj_1, w - 1 | 0);
        if (inductionVariable_0 <= last_0)
          $l$loop_0: do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var top = -1;
            var inductionVariable_1 = y0;
            if (inductionVariable_1 <= y1)
              $l$loop: do {
                var yy = inductionVariable_1;
                inductionVariable_1 = inductionVariable_1 + 1 | 0;
                var tmp4 = x;
                // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
                var y = yy;
                if (!(src.ej_1[imul(y, src.cj_1) + tmp4 | 0] === 0)) {
                  top = yy;
                  break $l$loop;
                }
              }
               while (!(yy === y1));
            if (top < 0)
              continue $l$loop_0;
            $l$loop_1: while (true) {
              var tmp;
              if (top > 0) {
                var tmp7 = x;
                // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
                var y_0 = top - 1 | 0;
                tmp = !(src.ej_1[imul(y_0, src.cj_1) + tmp7 | 0] === 0);
              } else {
                tmp = false;
              }
              if (!tmp) {
                break $l$loop_1;
              }
              top = top - 1 | 0;
            }
            var bottom = top;
            $l$loop_2: while (true) {
              var tmp_0;
              if (bottom < (h - 1 | 0)) {
                var tmp10 = x;
                // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
                var y_1 = bottom + 1 | 0;
                tmp_0 = !(src.ej_1[imul(y_1, src.cj_1) + tmp10 | 0] === 0);
              } else {
                tmp_0 = false;
              }
              if (!tmp_0) {
                break $l$loop_2;
              }
              bottom = bottom + 1 | 0;
            }
            if (((bottom - top | 0) + 1 | 0) <= maxRun) {
              var inductionVariable_2 = top;
              var last_1 = bottom;
              if (inductionVariable_2 <= last_1)
                do {
                  var yy_0 = inductionVariable_2;
                  inductionVariable_2 = inductionVariable_2 + 1 | 0;
                  out.ej_1[imul(yy_0, w) + x | 0] = 0;
                }
                 while (!(yy_0 === last_1));
            }
          }
           while (!(x === last_0));
      }
    }
    return out;
  };
  var StaffDetector_instance;
  function StaffDetector_getInstance() {
    return StaffDetector_instance;
  }
  function finalBarline($this, lined, g, endX) {
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = endX - g.nj();
    var tmp$ret$0 = roundToInt(this_0);
    var x0 = coerceAtLeast(tmp$ret$0, 0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = endX + g.nj();
    var tmp$ret$1 = roundToInt(this_1);
    var x1 = coerceAtMost(tmp$ret$1, lined.cj_1 - 1 | 0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_2 = (g.hj_1[1] + g.hj_1[2]) / 2;
    var ya = roundToInt(this_2);
    // Inline function 'kotlin.math.roundToInt' call
    var this_3 = (g.hj_1[2] + g.hj_1[3]) / 2;
    var yb = roundToInt(this_3);
    var run = 0;
    var best = 0;
    var inductionVariable = x0;
    if (inductionVariable <= x1)
      do {
        var x = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp;
        // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
        var x_0 = x;
        if (!(lined.ej_1[imul(ya, lined.cj_1) + x_0 | 0] === 0)) {
          // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
          var x_1 = x;
          tmp = !(lined.ej_1[imul(yb, lined.cj_1) + x_1 | 0] === 0);
        } else {
          tmp = false;
        }
        if (tmp) {
          run = run + 1 | 0;
          var tmp10 = best;
          // Inline function 'kotlin.math.max' call
          var b = run;
          best = Math.max(tmp10, b);
        } else {
          run = 0;
        }
      }
       while (!(x === x1));
    return best >= 0.35 * g.nj();
  }
  function trace($this, img, lined, g, head, toX, cy, dir, half) {
    var fromX = dir > 0 ? head.di_1 : head.bi_1;
    var sp = g.nj();
    var lineReach = g.kj_1 / 2.0 + 2.0;
    var tmp = 1.7 * sp;
    var tmp0 = 1.5 * sp;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = 0.08 * abs(toX - fromX | 0);
    var rise = tmp + Math.min(tmp0, b);
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = cy - rise;
    var tmp$ret$1 = roundToInt(this_0);
    var bandTop = coerceAtLeast(tmp$ret$1, 0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_1 = cy + rise;
    var tmp$ret$2 = roundToInt(this_1);
    var bandBottom = coerceAtMost(tmp$ret$2, img.dj_1 - 1 | 0);
    var thin = 0.55 * sp;
    // Inline function 'kotlin.math.roundToInt' call
    var this_2 = 0.25 * sp;
    // Inline function 'kotlin.math.max' call
    var b_0 = roundToInt(this_2);
    var reach = Math.max(2, b_0);
    // Inline function 'kotlin.math.roundToInt' call
    var this_3 = 0.6 * sp;
    // Inline function 'kotlin.math.max' call
    var b_1 = roundToInt(this_3);
    var gapMax = Math.max(3, b_1);
    // Inline function 'kotlin.math.roundToInt' call
    var this_4 = 0.4 * sp;
    var tmp$ret$7 = roundToInt(this_4);
    var goal = toX - imul(dir, tmp$ret$7) | 0;
    var seeds = ArrayList_init_$Create$();
    // Inline function 'kotlin.math.roundToInt' call
    var this_5 = 0.3 * sp;
    var inductionVariable = -roundToInt(this_5) | 0;
    // Inline function 'kotlin.math.roundToInt' call
    var this_6 = 1.2 * sp;
    var last = roundToInt(this_6);
    if (inductionVariable <= last)
      $l$loop_1: do {
        var dx = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var x = fromX + imul(dir, dx) | 0;
        if (!trace$inside(img, x))
          continue $l$loop_1;
        var y = bandTop;
        while (y <= bandBottom) {
          if (trace$thinAt(img, thin, x, y)) {
            var y0 = y;
            $l$loop_0: while (true) {
              var tmp_0;
              if ((y + 1 | 0) <= bandBottom) {
                // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
                var y_0 = y + 1 | 0;
                tmp_0 = !(img.ej_1[imul(y_0, img.cj_1) + x | 0] === 0);
              } else {
                tmp_0 = false;
              }
              if (!tmp_0) {
                break $l$loop_0;
              }
              y = y + 1 | 0;
            }
            var mid = (y0 + y | 0) / 2 | 0;
            var tmp_1;
            var tmp_2;
            // Inline function 'kotlin.math.abs' call
            var x_0 = mid - cy;
            if (Math.abs(x_0) <= 1.2 * sp) {
              tmp_2 = !trace$inHead(head, x, mid);
            } else {
              tmp_2 = false;
            }
            if (tmp_2) {
              var tmp$ret$12;
              $l$block_0: {
                // Inline function 'kotlin.collections.none' call
                var tmp_3;
                if (isInterface(seeds, Collection)) {
                  tmp_3 = seeds.o();
                } else {
                  tmp_3 = false;
                }
                if (tmp_3) {
                  tmp$ret$12 = true;
                  break $l$block_0;
                }
                var _iterator__ex2g4s = seeds.j();
                while (_iterator__ex2g4s.k()) {
                  var element = _iterator__ex2g4s.l();
                  if (abs(element.hc_1 - mid | 0) <= 1 && abs(element.gc_1 - x | 0) < 4) {
                    tmp$ret$12 = false;
                    break $l$block_0;
                  }
                }
                tmp$ret$12 = true;
              }
              tmp_1 = tmp$ret$12;
            } else {
              tmp_1 = false;
            }
            if (tmp_1) {
              seeds.e(to(x, mid));
            }
          }
          y = y + 1 | 0;
        }
        if (seeds.m() >= 24)
          break $l$loop_1;
      }
       while (!(dx === last));
    var sink = $this.fu_1;
    if (seeds.o()) {
      if (sink == null)
        null;
      else
        sink(fromX, cy, 'no seeds');
    }
    var _iterator__ex2g4s_0 = seeds.j();
    $l$loop_16: while (_iterator__ex2g4s_0.k()) {
      var _destruct__k2r9zo = _iterator__ex2g4s_0.l();
      var sx = _destruct__k2r9zo.ic();
      var sy = _destruct__k2r9zo.jc();
      var y_1 = sy;
      var x_1 = sx;
      var gap = 0;
      var thinCols = 0;
      var lineCols = 0;
      var lastThinX = x_1;
      var lastThinY = y_1;
      var lastKindThin = true;
      var cols = 0;
      var lo = y_1;
      var hi = y_1;
      var ok = true;
      var reached = false;
      var arcLo = y_1;
      var arcHi = y_1;
      var loX = x_1;
      var hiX = x_1;
      $l$loop_9: while (imul(goal - x_1 | 0, dir) > 0) {
        x_1 = x_1 + dir | 0;
        if (!trace$inside(img, x_1)) {
          ok = false;
          break $l$loop_9;
        }
        cols = cols + 1 | 0;
        var best = -1;
        var crossing = false;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= reach)
          $l$loop_5: do {
            var d = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            // Inline function 'kotlin.intArrayOf' call
            var indexedObject = new Int32Array([y_1 - d | 0, y_1 + d | 0]);
            var inductionVariable_1 = 0;
            var last_0 = indexedObject.length;
            $l$loop_4: while (inductionVariable_1 < last_0) {
              var yy = indexedObject[inductionVariable_1];
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              var tmp_4;
              if (yy < bandTop || yy > bandBottom) {
                tmp_4 = true;
              } else {
                // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
                var x_2 = x_1;
                tmp_4 = !!(img.ej_1[imul(yy, img.cj_1) + x_2 | 0] === 0);
              }
              if (tmp_4)
                continue $l$loop_4;
              if (img.st(x_1, yy) <= thin) {
                best = yy;
                break $l$loop_4;
              } else
                crossing = true;
            }
          }
           while (best < 0 && !(d === reach));
        var along = -1;
        if (best < 0 && !crossing) {
          var inductionVariable_2 = 0;
          if (inductionVariable_2 <= reach)
            $l$loop_7: do {
              var d_0 = inductionVariable_2;
              inductionVariable_2 = inductionVariable_2 + 1 | 0;
              // Inline function 'kotlin.intArrayOf' call
              var indexedObject_0 = new Int32Array([y_1 - d_0 | 0, y_1 + d_0 | 0]);
              var inductionVariable_3 = 0;
              var last_1 = indexedObject_0.length;
              $l$loop_6: while (inductionVariable_3 < last_1) {
                var yy_0 = indexedObject_0[inductionVariable_3];
                inductionVariable_3 = inductionVariable_3 + 1 | 0;
                var tmp_5;
                if ((bandTop <= yy_0 ? yy_0 <= bandBottom : false) && trace$onLine(g, lineReach, yy_0)) {
                  // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
                  var x_3 = x_1;
                  tmp_5 = !(lined.ej_1[imul(yy_0, lined.cj_1) + x_3 | 0] === 0);
                } else {
                  tmp_5 = false;
                }
                if (tmp_5) {
                  along = yy_0;
                  break $l$loop_6;
                }
              }
            }
             while (along < 0 && !(d_0 === reach));
        }
        if (best >= 0) {
          y_1 = best;
          gap = 0;
          thinCols = thinCols + 1 | 0;
          var tmp27 = lo;
          // Inline function 'kotlin.comparisons.minOf' call
          var b_2 = y_1;
          lo = Math.min(tmp27, b_2);
          var tmp29 = hi;
          // Inline function 'kotlin.comparisons.maxOf' call
          var b_3 = y_1;
          hi = Math.max(tmp29, b_3);
          lastThinX = x_1;
          lastThinY = y_1;
          lastKindThin = true;
          if (y_1 < arcLo) {
            arcLo = y_1;
            loX = x_1;
          }
          if (y_1 > arcHi) {
            arcHi = y_1;
            hiX = x_1;
          }
        } else if (along >= 0) {
          y_1 = along;
          gap = 0;
          lineCols = lineCols + 1 | 0;
          var tmp31 = lo;
          // Inline function 'kotlin.comparisons.minOf' call
          var b_4 = y_1;
          lo = Math.min(tmp31, b_4);
          var tmp33 = hi;
          // Inline function 'kotlin.comparisons.maxOf' call
          var b_5 = y_1;
          hi = Math.max(tmp33, b_5);
          lastKindThin = false;
        } else if (crossing)
          gap = 0;
        else {
          gap = gap + 1 | 0;
          if (gap > gapMax) {
            if (half && abs(lastThinX - sx | 0) >= 0.9 * sp && lastKindThin) {
              x_1 = lastThinX;
              break $l$loop_9;
            }
            ok = false;
            break $l$loop_9;
          }
        }
      }
      if (ok && imul(goal - x_1 | 0, dir) <= 0)
        reached = true;
      if (!ok || cols === 0) {
        if (sink == null)
          null;
        else
          sink(fromX, cy, 'seed ' + sx + ',' + sy + ' lost at ' + x_1 + ',' + y_1);
        continue $l$loop_16;
      }
      if (half && (x_1 - head.di_1 | 0) < 0.6 * sp) {
        if (sink == null)
          null;
        else
          sink(fromX, cy, 'seed ' + sx + ',' + sy + ' too short');
        continue $l$loop_16;
      }
      if ((thinCols + lineCols | 0) < cols * 0.6 || thinCols < cols * (half ? 0.2 : 0.08)) {
        if (sink == null)
          null;
        else
          sink(fromX, cy, 'seed ' + sx + ',' + sy + ' thin ' + thinCols + '+' + lineCols + '/' + cols);
        continue $l$loop_16;
      }
      var shortBy = abs(x_1 - lastThinX | 0);
      var tmp_6;
      if (!(half && reached)) {
        var tmp_7;
        if (shortBy > 0.6 * sp) {
          tmp_7 = true;
        } else {
          var tmp_8;
          if (shortBy > 0.4 * sp) {
            // Inline function 'kotlin.math.abs' call
            var x_4 = lastThinY - cy;
            tmp_8 = Math.abs(x_4) > 0.75 * sp;
          } else {
            tmp_8 = false;
          }
          tmp_7 = tmp_8;
        }
        tmp_6 = tmp_7;
      } else {
        tmp_6 = false;
      }
      if (tmp_6) {
        if (sink == null)
          null;
        else
          sink(fromX, cy, 'seed ' + sx + ',' + sy + ' ends on a line');
        continue $l$loop_16;
      }
      // Inline function 'kotlin.math.abs' call
      var x_5 = y_1 - cy;
      if (Math.abs(x_5) > (half ? 1.7 : 1.2) * sp) {
        if (sink == null)
          null;
        else
          sink(fromX, cy, 'seed ' + sx + ',' + sy + ' ends far ' + y_1);
        continue $l$loop_16;
      }
      var chord = (sy + y_1 | 0) / 2.0;
      // Inline function 'kotlin.math.abs' call
      var x_6 = lo - chord;
      var tmp39 = Math.abs(x_6);
      // Inline function 'kotlin.math.abs' call
      var x_7 = hi - chord;
      // Inline function 'kotlin.math.max' call
      var b_6 = Math.abs(x_7);
      var bow = Math.max(tmp39, b_6);
      if (bow < (half ? 0.1 : 0.15) * sp) {
        if (sink == null)
          null;
        else
          sink(fromX, cy, 'seed ' + sx + ',' + sy + ' flat ' + bow);
        continue $l$loop_16;
      }
      if (!half) {
        // Inline function 'kotlin.math.abs' call
        var x_8 = arcLo - chord;
        var tmp_9 = Math.abs(x_8);
        // Inline function 'kotlin.math.abs' call
        var x_9 = arcHi - chord;
        var upward = tmp_9 >= Math.abs(x_9);
        var peak = upward ? loX : hiX;
        var span = coerceAtLeast(abs(x_1 - sx | 0), 1);
        var at = abs(peak - sx | 0) / span;
        if (at < 0.15 || at > 0.85) {
          if (sink == null)
            null;
          else {
            // Inline function 'kotlin.math.roundToInt' call
            var this_7 = at * 100;
            sink(fromX, cy, 'seed ' + sx + ',' + sy + ' peaks at an end ' + roundToInt(this_7) + '%');
          }
          continue $l$loop_16;
        }
      }
      if (sink == null)
        null;
      else
        sink(fromX, cy, 'TIE from ' + sx + ',' + sy + ' to ' + x_1 + ',' + y_1 + ' (arc ' + arcLo + ' at ' + loX + ' to ' + arcHi + ' at ' + hiX + ', thin ' + thinCols + ' line ' + lineCols + ' of ' + cols + ')');
      return x_1;
    }
    return null;
  }
  function trace$onLine($g, lineReach, y) {
    var tmp0 = $g.hj_1;
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlin.collections.any' call
      var inductionVariable = 0;
      var last = tmp0.length;
      while (inductionVariable < last) {
        var element = tmp0[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.math.abs' call
        var x = element - y;
        if (Math.abs(x) <= lineReach) {
          tmp$ret$2 = true;
          break $l$block;
        }
      }
      tmp$ret$2 = false;
    }
    return tmp$ret$2;
  }
  function trace$inside($img, x) {
    return 0 <= x ? x < $img.cj_1 : false;
  }
  function trace$thinAt($img, thin, x, y) {
    var tmp;
    // Inline function 'au.com.cullenmedia.pitchwhat.omr.BinaryImage.isInk' call
    if (!($img.ej_1[imul(y, $img.cj_1) + x | 0] === 0)) {
      tmp = $img.st(x, y) <= thin;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function trace$inHead($head, x, y) {
    var tmp;
    var containsLower = $head.bi_1 - 1 | 0;
    if (x <= ($head.di_1 + 1 | 0) ? containsLower <= x : false) {
      var containsLower_0 = $head.ci_1 - 1 | 0;
      tmp = y <= ($head.ei_1 + 1 | 0) ? containsLower_0 <= y : false;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function Ties() {
    this.fu_1 = null;
  }
  protoOf(Ties).gu = function (img, lined, g, a, b, cy) {
    return !(trace(this, img, lined, g, a, b.bi_1, cy, 1, false) == null);
  };
  protoOf(Ties).hv = function (img, lined, g, a, endX, cy) {
    if (endX - a.di_1 <= g.nj() * 1.2 || finalBarline(this, lined, g, endX))
      return false;
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = endX - g.nj() * 0.6;
    var tmp$ret$0 = roundToInt(this_0);
    var tmp0_elvis_lhs = trace(this, img, lined, g, a, tmp$ret$0, cy, 1, true);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var end = tmp;
    var tmp_0 = endX - end;
    var tmp1 = 1.5 * g.nj();
    // Inline function 'kotlin.math.max' call
    var b = 0.5 * (endX - a.di_1);
    return tmp_0 <= Math.max(tmp1, b);
  };
  var Ties_instance;
  function Ties_getInstance() {
    return Ties_instance;
  }
  function floorDiv(a, b) {
    var q = a / b | 0;
    return !((a % b | 0) === 0) && (a ^ b) < 0 ? q - 1 | 0 : q;
  }
  function floorMod(a, b) {
    return a - imul(floorDiv(a, b), b) | 0;
  }
  function fixed2(v) {
    var scaled = roundToLong(v * 100.0);
    var sign = scaled.w(new Long(0, 0)) < 0 ? '-' : '';
    // Inline function 'kotlin.Long.div' call
    var whole = abs_0(scaled).v1(toLong(100));
    // Inline function 'kotlin.Long.rem' call
    var frac = abs_0(scaled).w1(toLong(100));
    return sign + whole.toString() + '.' + (frac.w(new Long(10, 0)) < 0 ? '0' + frac.toString() : frac.toString());
  }
  function Stopwatch() {
    this.nu_1 = Monotonic_instance.ua();
  }
  protoOf(Stopwatch).ou = function () {
    return _Duration___get_inWholeMilliseconds__impl__msfiry(ValueTimeMark__elapsedNow_impl_eonqvs(this.nu_1));
  };
  function OmrCancelledException() {
    RuntimeException_init_$Init$('OMR cancelled', this);
    captureStack(this, OmrCancelledException);
  }
  function toGray($this, rgba, width, height) {
    var out = new Int8Array(imul(width, height));
    var i = 0;
    var p = 0;
    while (i < out.length) {
      // Inline function 'org.khronos.webgl.get' call
      // Inline function 'kotlin.js.asDynamic' call
      var r = rgba[p] & 255;
      // Inline function 'org.khronos.webgl.get' call
      // Inline function 'kotlin.js.asDynamic' call
      var g = rgba[p + 1 | 0] & 255;
      // Inline function 'org.khronos.webgl.get' call
      // Inline function 'kotlin.js.asDynamic' call
      var b = rgba[p + 2 | 0] & 255;
      // Inline function 'org.khronos.webgl.get' call
      // Inline function 'kotlin.js.asDynamic' call
      var a = rgba[p + 3 | 0] & 255;
      var dark = r < g ? r < b ? r : b : g < b ? g : b;
      out[i] = toByte(a < 128 ? 255 : dark);
      i = i + 1 | 0;
      p = p + 4 | 0;
    }
    return new GrayImage(width, height, out);
  }
  function PitchPleaseOmr$analyzePage$lambda($onProgress) {
    return function (it) {
      $onProgress(it);
      return Unit_instance;
    };
  }
  function PitchPleaseOmr() {
  }
  protoOf(PitchPleaseOmr).hw = function () {
    return 18;
  };
  protoOf(PitchPleaseOmr).analyzePage = function (rgba, width, height, pageIndex, defaultClef, onProgress) {
    var gray = toGray(this, rgba, width, height);
    var options = new OmrOptions(defaultClef === 'bass' ? Clef_BASS_getInstance() : Clef_TREBLE_getInstance());
    var tmp = new OmrEngine(options);
    var analysis = tmp.iv(gray, pageIndex, PitchPleaseOmr$analyzePage$lambda(onProgress));
    return toJs(analysis);
  };
  protoOf(PitchPleaseOmr).noteAt = function (analysis, x, y, radiusPx) {
    var tmp0_elvis_lhs = analysis.iw_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var page = tmp;
    var tmp1_elvis_lhs = HitTester_instance.kq(page, x, y, radiusPx);
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return null;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var hit = tmp_0;
    var tmp0 = analysis.notes;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var inductionVariable = 0;
      var last = tmp0.length;
      while (inductionVariable < last) {
        var element = tmp0[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (element.id === hit.lq_1) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    return tmp$ret$1;
  };
  protoOf(PitchPleaseOmr).frequency = function (midi, semitoneOffset, a4Hz) {
    return PitchMath_getInstance().vv(PitchMath_getInstance().uv(midi + semitoneOffset | 0), a4Hz);
  };
  protoOf(PitchPleaseOmr).isPlayable = function (midi, semitoneOffset) {
    var containsArg = midi + semitoneOffset | 0;
    return 21 <= containsArg ? containsArg <= 108 : false;
  };
  protoOf(PitchPleaseOmr).details = function (runs, fileName, analysis) {
    var tmp = ChartDetails_getInstance();
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(runs.length);
    var inductionVariable = 0;
    var last = runs.length;
    while (inductionVariable < last) {
      var item = runs[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$0 = new Run(item.text, item.x, item.y, item.size, item.width);
      destination.e(tmp$ret$0);
    }
    var lines = tmp.en(destination);
    var tmp_0 = ChartDetails_getInstance();
    var s = tmp_0.hn(lines, fileName, analysis == null ? null : analysis.iw_1);
    // Inline function 'kotlin.collections.map' call
    var this_0 = s.zk_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.j();
    while (_iterator__ex2g4s.k()) {
      var item_0 = _iterator__ex2g4s.l();
      var tmp$ret$3 = new CategoryJs(item_0.gc_1, item_0.hc_1);
      destination_0.e(tmp$ret$3);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$6 = copyToArray(destination_0);
    return new DetailsJs(s.tk_1, s.uk_1, s.vk_1, s.wk_1, s.xk_1, s.yk_1, tmp$ret$6);
  };
  protoOf(PitchPleaseOmr).combine = function (pages, fileName) {
    var tmp = ChartDetails_getInstance();
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(pages.length);
    var inductionVariable = 0;
    var last = pages.length;
    while (inductionVariable < last) {
      var item = pages[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.collections.map' call
      var this_0 = item.categories;
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(this_0.length);
      var inductionVariable_0 = 0;
      var last_0 = this_0.length;
      while (inductionVariable_0 < last_0) {
        var item_0 = this_0[inductionVariable_0];
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var tmp$ret$0 = to(item_0.group, item_0.value);
        destination_0.e(tmp$ret$0);
      }
      var tmp$ret$3 = new Suggestion(item.title, item.subtitle, item.arranger, item.voicing, item.key, item.startingPitch, destination_0);
      destination.e(tmp$ret$3);
    }
    var s = tmp.kn(destination, fileName);
    // Inline function 'kotlin.collections.map' call
    var this_1 = s.zk_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var _iterator__ex2g4s = this_1.j();
    while (_iterator__ex2g4s.k()) {
      var item_1 = _iterator__ex2g4s.l();
      var tmp$ret$6 = new CategoryJs(item_1.gc_1, item_1.hc_1);
      destination_1.e(tmp$ret$6);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$9 = copyToArray(destination_1);
    return new DetailsJs(s.tk_1, s.uk_1, s.vk_1, s.wk_1, s.xk_1, s.yk_1, tmp$ret$9);
  };
  var PitchPleaseOmr_instance;
  function PitchPleaseOmr_getInstance() {
    return PitchPleaseOmr_instance;
  }
  function TextRunJs(text, x, y, size, width) {
    this.text = text;
    this.x = x;
    this.y = y;
    this.size = size;
    this.width = width;
  }
  protoOf(TextRunJs).jw = function () {
    return this.text;
  };
  protoOf(TextRunJs).kw = function () {
    return this.x;
  };
  protoOf(TextRunJs).lw = function () {
    return this.y;
  };
  protoOf(TextRunJs).m = function () {
    return this.size;
  };
  protoOf(TextRunJs).wi = function () {
    return this.width;
  };
  function CategoryJs(group, value) {
    this.group = group;
    this.value = value;
  }
  protoOf(CategoryJs).mw = function () {
    return this.group;
  };
  protoOf(CategoryJs).e1 = function () {
    return this.value;
  };
  function DetailsJs(title, subtitle, arranger, voicing, key, startingPitch, categories) {
    this.title = title;
    this.subtitle = subtitle;
    this.arranger = arranger;
    this.voicing = voicing;
    this.key = key;
    this.startingPitch = startingPitch;
    this.categories = categories;
  }
  protoOf(DetailsJs).nw = function () {
    return this.title;
  };
  protoOf(DetailsJs).ow = function () {
    return this.subtitle;
  };
  protoOf(DetailsJs).pw = function () {
    return this.arranger;
  };
  protoOf(DetailsJs).qw = function () {
    return this.voicing;
  };
  protoOf(DetailsJs).d1 = function () {
    return this.key;
  };
  protoOf(DetailsJs).rw = function () {
    return this.startingPitch;
  };
  protoOf(DetailsJs).sw = function () {
    return this.categories;
  };
  function NoteJs(id, midi, pitchName, octave, staffId, measure, left, top, right, bottom, stem) {
    this.id = id;
    this.midi = midi;
    this.pitchName = pitchName;
    this.octave = octave;
    this.staffId = staffId;
    this.measure = measure;
    this.left = left;
    this.top = top;
    this.right = right;
    this.bottom = bottom;
    this.stem = stem;
  }
  protoOf(NoteJs).tw = function () {
    return this.id;
  };
  protoOf(NoteJs).uw = function () {
    return this.midi;
  };
  protoOf(NoteJs).vw = function () {
    return this.pitchName;
  };
  protoOf(NoteJs).ww = function () {
    return this.octave;
  };
  protoOf(NoteJs).xw = function () {
    return this.staffId;
  };
  protoOf(NoteJs).yw = function () {
    return this.measure;
  };
  protoOf(NoteJs).zw = function () {
    return this.left;
  };
  protoOf(NoteJs).rk = function () {
    return this.top;
  };
  protoOf(NoteJs).ax = function () {
    return this.right;
  };
  protoOf(NoteJs).sk = function () {
    return this.bottom;
  };
  protoOf(NoteJs).bx = function () {
    return this.stem;
  };
  protoOf(NoteJs).cr = function () {
    return (this.left + this.right) / 2.0;
  };
  protoOf(NoteJs).dr = function () {
    return (this.top + this.bottom) / 2.0;
  };
  function StaffJs(id, system, clef, octaveShift, fifths, keyVerified, top, bottom, left, right, spacing) {
    this.id = id;
    this.system = system;
    this.clef = clef;
    this.octaveShift = octaveShift;
    this.fifths = fifths;
    this.keyVerified = keyVerified;
    this.top = top;
    this.bottom = bottom;
    this.left = left;
    this.right = right;
    this.spacing = spacing;
  }
  protoOf(StaffJs).tw = function () {
    return this.id;
  };
  protoOf(StaffJs).cx = function () {
    return this.system;
  };
  protoOf(StaffJs).dx = function () {
    return this.clef;
  };
  protoOf(StaffJs).ex = function () {
    return this.octaveShift;
  };
  protoOf(StaffJs).fx = function () {
    return this.fifths;
  };
  protoOf(StaffJs).gx = function () {
    return this.keyVerified;
  };
  protoOf(StaffJs).rk = function () {
    return this.top;
  };
  protoOf(StaffJs).sk = function () {
    return this.bottom;
  };
  protoOf(StaffJs).zw = function () {
    return this.left;
  };
  protoOf(StaffJs).ax = function () {
    return this.right;
  };
  protoOf(StaffJs).nj = function () {
    return this.spacing;
  };
  function AnalysisJs(page, widthPx, heightPx, engineVersion, confidence, elapsedMillis, notes, staves, warnings) {
    this.page = page;
    this.widthPx = widthPx;
    this.heightPx = heightPx;
    this.engineVersion = engineVersion;
    this.confidence = confidence;
    this.elapsedMillis = elapsedMillis;
    this.notes = notes;
    this.staves = staves;
    this.warnings = warnings;
    this.iw_1 = null;
  }
  protoOf(AnalysisJs).hx = function () {
    return this.page;
  };
  protoOf(AnalysisJs).ix = function () {
    return this.widthPx;
  };
  protoOf(AnalysisJs).jx = function () {
    return this.heightPx;
  };
  protoOf(AnalysisJs).hw = function () {
    return this.engineVersion;
  };
  protoOf(AnalysisJs).kx = function () {
    return this.confidence;
  };
  protoOf(AnalysisJs).lx = function () {
    return this.elapsedMillis;
  };
  protoOf(AnalysisJs).mx = function () {
    return this.notes;
  };
  protoOf(AnalysisJs).nx = function () {
    return this.staves;
  };
  protoOf(AnalysisJs).ox = function () {
    return this.warnings;
  };
  protoOf(AnalysisJs).px = function (_set____db54di) {
    this.iw_1 = _set____db54di;
  };
  protoOf(AnalysisJs).qx = function () {
    return this.iw_1;
  };
  function toJs(_this__u8e3s4) {
    var tmp = _this__u8e3s4.ll_1.g2();
    // Inline function 'kotlin.collections.map' call
    var this_0 = _this__u8e3s4.il_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var tmp$ret$0 = new NoteJs(item.lq_1, item.pq_1, item.qq_1, item.rq_1, item.nq_1, item.wq_1, item.tq_1.yq_1, item.tq_1.zq_1, item.tq_1.ar_1, item.tq_1.br_1, item.xq_1);
      destination.e(tmp$ret$0);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp_0 = copyToArray(destination);
    // Inline function 'kotlin.collections.map' call
    var this_1 = _this__u8e3s4.hl_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var _iterator__ex2g4s_0 = this_1.j();
    while (_iterator__ex2g4s_0.k()) {
      var item_0 = _iterator__ex2g4s_0.l();
      var tmp$ret$4 = new StaffJs(item_0.nl_1, item_0.ol_1, item_0.ql_1.equals(Clef_BASS_getInstance()) ? 'bass' : 'treble', item_0.sl_1, item_0.tl_1, item_0.dm_1, item_0.rk(), item_0.sk(), item_0.vl_1, item_0.wl_1, item_0.xl_1);
      destination_0.e(tmp$ret$4);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp_1 = copyToArray(destination_0);
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_2 = _this__u8e3s4.kl_1;
    var tmp$ret$8 = copyToArray(this_2);
    // Inline function 'kotlin.also' call
    var this_3 = new AnalysisJs(_this__u8e3s4.dl_1, _this__u8e3s4.el_1, _this__u8e3s4.fl_1, _this__u8e3s4.gl_1, _this__u8e3s4.jl_1, tmp, tmp_0, tmp_1, tmp$ret$8);
    this_3.iw_1 = _this__u8e3s4;
    return this_3;
  }
  //region block: post-declaration
  protoOf($serializer).uh = typeParametersSerializers;
  protoOf($serializer_0).uh = typeParametersSerializers;
  protoOf($serializer_1).uh = typeParametersSerializers;
  defineProp(protoOf(PitchPleaseOmr), 'engineVersion', protoOf(PitchPleaseOmr).hw);
  defineProp(protoOf(NoteJs), 'centerX', protoOf(NoteJs).cr);
  defineProp(protoOf(NoteJs), 'centerY', protoOf(NoteJs).dr);
  //endregion
  //region block: init
  AccidentalDetector_instance = new AccidentalDetector();
  AccidentalShape_instance = new AccidentalShape();
  BarlineDetector_instance = new BarlineDetector();
  Deskew_instance = new Deskew();
  Companion_instance = new Companion();
  HeadCandidates_instance = new HeadCandidates();
  HeaderReader_instance = new HeaderReader();
  HitTester_instance = new HitTester();
  KeyChangeDetector_instance = new KeyChangeDetector();
  Companion_instance_0 = new Companion_0();
  Companion_instance_4 = new Companion_4();
  NetHeads_instance = new NetHeads();
  NetAccidentals_instance = new NetAccidentals();
  NoteheadDetector_instance = new NoteheadDetector();
  Companion_instance_8 = new Companion_8();
  PdfText_instance = new PdfText();
  Companion_instance_9 = new Companion_9();
  StaffDetector_instance = new StaffDetector();
  Ties_instance = new Ties();
  PitchPleaseOmr_instance = new PitchPleaseOmr();
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    var $au = _.au || (_.au = {});
    var $au$com = $au.com || ($au.com = {});
    var $au$com$cullenmedia = $au$com.cullenmedia || ($au$com.cullenmedia = {});
    var $au$com$cullenmedia$pitchwhat = $au$com$cullenmedia.pitchwhat || ($au$com$cullenmedia.pitchwhat = {});
    var $au$com$cullenmedia$pitchwhat$web = $au$com$cullenmedia$pitchwhat.web || ($au$com$cullenmedia$pitchwhat.web = {});
    defineProp($au$com$cullenmedia$pitchwhat$web, 'PitchPleaseOmr', PitchPleaseOmr_getInstance);
    $au$com$cullenmedia$pitchwhat$web.TextRunJs = TextRunJs;
    $au$com$cullenmedia$pitchwhat$web.CategoryJs = CategoryJs;
    $au$com$cullenmedia$pitchwhat$web.DetailsJs = DetailsJs;
    $au$com$cullenmedia$pitchwhat$web.NoteJs = NoteJs;
    $au$com$cullenmedia$pitchwhat$web.StaffJs = StaffJs;
    $au$com$cullenmedia$pitchwhat$web.AnalysisJs = AnalysisJs;
  }
  $jsExportAll$(_);
  //endregion
  return _;
}));

//# sourceMappingURL=PitchPlease-webomr.js.map
