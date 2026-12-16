/* ==========================================================================
   YCS4 — Công cụ Ôn thi Kết thúc Học phần (RHM - ĐH Phenikaa)
   Frontend Application Logic (Zero External Runtime Dependencies)
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'ycs4_study_state_v1';
  var THEME_KEY = 'ycs4_theme_v1';
  var DRIVE_FOLDER_URL = 'https://drive.google.com/drive/folders/1sYW-DbtcJARX3aT5vOegoEIXF5xtFukt';
  var CANONICAL_ORDER = ['slb', 'hsls', 'duocly', 'gpb'];

  var CANONICAL_DEFAULTS = {
    slb: {
      id: 'slb',
      name: 'Sinh lý bệnh',
      shortName: 'SLB',
      color: '#ef4444',
      icon: 'activity',
      description: 'Cơ chế bệnh sinh tạo máu, tuần hoàn, hô hấp, tiêu hóa và gan mật.'
    },
    hsls: {
      id: 'hsls',
      name: 'Hóa sinh lâm sàng',
      shortName: 'HSLS',
      color: '#0ea5e9',
      icon: 'flask',
      description: 'Xét nghiệm hóa sinh gan mật, lipid máu, tim mạch, đái tháo đường, thận và chuyển hóa protein/acid amin.'
    },
    duocly: {
      id: 'duocly',
      name: 'Dược lý',
      shortName: 'Dược lý',
      color: '#10b981',
      icon: 'pill',
      description: 'Phân nhóm, cơ chế tác dụng, chỉ định, tác dụng không mong muốn và chống chỉ định của các nhóm thuốc thiết yếu.'
    },
    gpb: {
      id: 'gpb',
      name: 'Bệnh học & Giải phẫu bệnh',
      shortName: 'Bệnh học',
      color: '#8b5cf6',
      icon: 'microscope',
      description: 'Tổn thương đại thể, vi thể, phân loại mô bệnh học và liên hệ lâm sàng các bệnh lý.'
    }
  };

  /* ------------------------------------------------------------------------
     1. Security, Escaping & Text Normalization Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(val) {
    if (val === null || val === undefined) return '';
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeColor(color, fallback) {
    var c = String(color || '').trim();
    if (/^#[0-9a-fA-F]{3,8}$/.test(c)) return c;
    return fallback || '#2563eb';
  }

  function hexToRgba(hex, alpha) {
    var clean = sanitizeColor(hex, '#2563eb').replace('#', '');
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    var num = parseInt(clean.slice(0, 6), 16);
    if (isNaN(num)) return 'rgba(37, 99, 235, ' + alpha + ')';
    var r = (num >> 16) & 255;
    var g = (num >> 8) & 255;
    var b = num & 255;
    return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + alpha + ')';
  }

  function normalizeVi(str) {
    if (!str) return '';
    return String(str)
      .toLowerCase()
      .replace(/đ/g, 'd')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function formatStudyBullet(text) {
    var raw = String(text || '').trim();
    var colonIdx = raw.indexOf(':');
    if (colonIdx > 1 && colonIdx <= 68) {
      var lead = raw.slice(0, colonIdx);
      var rest = raw.slice(colonIdx + 1);
      return '<span class="bullet-lead">' + escapeHtml(lead) + ':</span>' + escapeHtml(rest);
    }
    return escapeHtml(raw);
  }

  function highlightMatchHtml(text, rawQuery) {
    var safeText = String(text || '').normalize('NFC');
    var q = String(rawQuery || '').trim().normalize('NFC');
    if (!q) return escapeHtml(safeText);

    var normText = normalizeVi(safeText);
    var normQ = normalizeVi(q);
    if (!normQ) return escapeHtml(safeText);

    // Since NFD base character length matches 1-to-1 with original JS UTF-16 code units for Vietnamese BMP characters
    var idx = normText.indexOf(normQ);
    if (idx === -1 || normText.length !== safeText.length) {
      var directIdx = safeText.toLowerCase().indexOf(q.toLowerCase());
      if (directIdx === -1) return escapeHtml(safeText);
      return (
        escapeHtml(safeText.slice(0, directIdx)) +
        '<mark>' + escapeHtml(safeText.slice(directIdx, directIdx + q.length)) + '</mark>' +
        escapeHtml(safeText.slice(directIdx + q.length))
      );
    }

    var start = Math.max(0, idx - 48);
    var end = Math.min(safeText.length, idx + normQ.length + 92);
    var prefix = (start > 0 ? '…' : '') + safeText.slice(start, idx);
    var match = safeText.slice(idx, idx + normQ.length);
    var suffix = safeText.slice(idx + normQ.length, end) + (end < safeText.length ? '…' : '');

    return escapeHtml(prefix) + '<mark>' + escapeHtml(match) + '</mark>' + escapeHtml(suffix);
  }

  function formatDuration(sec) {
    var s = Math.max(0, Math.floor(Number(sec) || 0));
    var m = Math.floor(s / 60);
    var rem = s % 60;
    return (m < 10 ? '0' + m : String(m)) + ':' + (rem < 10 ? '0' + rem : String(rem));
  }

  function formatDateTimeVi(isoStr) {
    try {
      var d = new Date(isoStr);
      if (isNaN(d.getTime())) return '';
      var pad = function (n) { return n < 10 ? '0' + n : String(n); };
      return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
    } catch (e) {
      return '';
    }
  }

  function pct(num, den) {
    if (!den || den <= 0) return 0;
    return Math.round((num / den) * 100);
  }

  /* ------------------------------------------------------------------------
     2. Inline SVG Icons Map
     ------------------------------------------------------------------------ */
  function getIconSvg(name) {
    switch (name) {
      case 'activity':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>';
      case 'flask':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/></svg>';
      case 'pill':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>';
      case 'microscope':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>';
      case 'book':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>';
      case 'cards':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="16" height="13" rx="2"/><path d="M6 6V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-2"/></svg>';
      case 'check-square':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>';
      case 'timer':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5"/><path d="M10 2h4"/></svg>';
      case 'alert':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>';
      case 'file':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>';
      case 'external':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>';
      case 'zap':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';
      case 'target':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>';
      case 'download':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';
      case 'upload':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>';
      case 'shuffle':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>';
      default:
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>';
    }
  }

  /* ------------------------------------------------------------------------
     3. Defensive Data Normalization & Indexing
     ------------------------------------------------------------------------ */
  function stripOptionPrefixes(rawOptions) {
    var arr = Array.isArray(rawOptions) ? rawOptions.slice(0, 4) : [];
    while (arr.length < 4) arr.push('—');
    var letters = ['A', 'B', 'C', 'D'];
    var strings = arr.map(function (o) { return String(o === null || o === undefined ? '' : o).trim(); });

    var seqMatches = 0;
    for (var i = 0; i < 4; i++) {
      var reSeq = new RegExp('^' + letters[i] + '\\s*[\\.\\)\\:\\-]\\s+', 'i');
      if (reSeq.test(strings[i])) seqMatches++;
    }

    return strings.map(function (s, idx) {
      if (seqMatches >= 2) {
        var reSeqStrip = new RegExp('^' + letters[idx] + '\\s*[\\.\\)\\:\\-]\\s+', 'i');
        return s.replace(reSeqStrip, '').trim();
      }
      // Strip explicit closing parenthesis/colon prefixes like "A) " or "B: "
      if (/^[A-Da-d]\s*[\)\:]\s+/.test(s)) {
        return s.replace(/^[A-Da-d]\s*[\)\:]\s+/, '').trim();
      }
      // Strip matching letter + dot ONLY if next character is uppercase/digit (preserves "C. difficile", "B. fragilis")
      var reUpperDot = new RegExp('^' + letters[idx] + '\\.\\s+(?=[A-Z0-9ÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ])');
      if (reUpperDot.test(s)) {
        return s.replace(new RegExp('^' + letters[idx] + '\\.\\s+'), '').trim();
      }
      return s;
    });
  }

  function normalizeModules(rawList) {
    var list = Array.isArray(rawList) ? rawList : [];
    var byId = Object.create(null);
    var extraIds = [];

    list.forEach(function (item) {
      if (!item || typeof item !== 'object') return;
      var id = String(item.id || '').trim().toLowerCase();
      if (!id) return;
      if (CANONICAL_ORDER.indexOf(id) === -1 && extraIds.indexOf(id) === -1) {
        extraIds.push(id);
      }
      byId[id] = item;
    });

    var orderedIds = CANONICAL_ORDER.filter(function (id) { return Boolean(byId[id]); }).concat(extraIds);

    var seenLessonIds = Object.create(null);
    var seenFcIds = Object.create(null);
    var seenQIds = Object.create(null);

    var modules = [];
    var lessonsById = Object.create(null);
    var flashcardsById = Object.create(null);
    var questionsById = Object.create(null);
    var allLessons = [];
    var allFlashcards = [];
    var allQuestions = [];
    var searchEntries = [];

    orderedIds.forEach(function (modId) {
      var rawMod = byId[modId];
      var def = CANONICAL_DEFAULTS[modId] || {
        id: modId,
        name: modId.toUpperCase(),
        shortName: modId.toUpperCase(),
        color: '#2563eb',
        icon: 'activity',
        description: ''
      };

      var modColor = sanitizeColor(rawMod.color || def.color, def.color);
      var modName = String(rawMod.name || def.name).trim();
      var modShort = String(rawMod.shortName || def.shortName).trim();
      var modIcon = String(rawMod.icon || def.icon).trim();
      var modDesc = String(rawMod.description || def.description).trim();

      var rawLessons = Array.isArray(rawMod.lessons) ? rawMod.lessons : [];
      var normLessons = [];
      var modFcCount = 0;
      var modQCount = 0;

      rawLessons.forEach(function (rawLes, lIdx) {
        if (!rawLes || typeof rawLes !== 'object') return;
        var baseLesId = String(rawLes.id || (modId + '-' + (lIdx + 1))).trim();
        var lesId = seenLessonIds[baseLesId] ? baseLesId + '-' + (lIdx + 1) : baseLesId;
        seenLessonIds[lesId] = true;

        var lesTitle = String(rawLes.title || ('Bài ' + (lIdx + 1))).trim();
        var lesOverview = String(rawLes.overview || '').trim();

        var sourceFiles = (Array.isArray(rawLes.sourceFiles) ? rawLes.sourceFiles : [])
          .filter(function (sf) { return sf && typeof sf === 'object' && (sf.name || sf.driveId); })
          .map(function (sf) {
            var dId = String(sf.driveId || '').trim();
            return {
              name: String(sf.name || 'Tài liệu gốc').trim(),
              driveId: dId,
              url: dId ? 'https://drive.google.com/file/d/' + encodeURIComponent(dId) + '/view' : DRIVE_FOLDER_URL
            };
          });

        var objectives = (Array.isArray(rawLes.objectives) ? rawLes.objectives : [])
          .map(function (o) { return String(o || '').trim(); })
          .filter(Boolean);

        var clinicalPearls = (Array.isArray(rawLes.clinicalPearls) ? rawLes.clinicalPearls : [])
          .map(function (p) { return String(p || '').trim(); })
          .filter(Boolean);

        var sections = (Array.isArray(rawLes.sections) ? rawLes.sections : [])
          .filter(function (sec) { return sec && typeof sec === 'object'; })
          .map(function (sec, sIdx) {
            var heading = String(sec.heading || ('Mục ' + (sIdx + 1))).trim();
            var bullets = (Array.isArray(sec.bullets) ? sec.bullets : [])
              .map(function (b) { return String(b || '').trim(); })
              .filter(Boolean);

            var table = null;
            if (sec.table && typeof sec.table === 'object') {
              var headers = Array.isArray(sec.table.headers)
                ? sec.table.headers.map(function (h) { return String(h === null || h === undefined ? '' : h).trim(); })
                : [];
              var rows = Array.isArray(sec.table.rows)
                ? sec.table.rows
                    .filter(Array.isArray)
                    .map(function (r) {
                      return r.map(function (cell) { return String(cell === null || cell === undefined ? '' : cell).trim(); });
                    })
                : [];
              if (headers.length > 0 || rows.length > 0) {
                table = { headers: headers, rows: rows };
              }
            }

            var secDomId = 'sec-' + lesId + '-' + sIdx;
            return {
              domId: secDomId,
              heading: heading,
              bullets: bullets,
              table: table
            };
          });

        var flashcards = (Array.isArray(rawLes.flashcards) ? rawLes.flashcards : [])
          .filter(function (fc) { return fc && typeof fc === 'object' && (fc.front || fc.back); })
          .map(function (fc, fIdx) {
            var baseFcId = String(fc.id || (lesId + '-fc' + (fIdx + 1))).trim();
            var fcId = seenFcIds[baseFcId] ? baseFcId + '-' + (fIdx + 1) : baseFcId;
            seenFcIds[fcId] = true;

            var cardObj = {
              id: fcId,
              front: String(fc.front || '').trim(),
              back: String(fc.back || '').trim(),
              tag: String(fc.tag || 'Trọng tâm').trim(),
              moduleId: modId,
              moduleName: modName,
              moduleShortName: modShort,
              moduleColor: modColor,
              lessonId: lesId,
              lessonTitle: lesTitle
            };
            flashcardsById[fcId] = cardObj;
            allFlashcards.push(cardObj);
            return cardObj;
          });

        var questions = (Array.isArray(rawLes.questions) ? rawLes.questions : [])
          .filter(function (q) { return q && typeof q === 'object' && q.stem; })
          .map(function (q, qIdx) {
            var baseQId = String(q.id || (lesId + '-q' + (qIdx + 1))).trim();
            var qId = seenQIds[baseQId] ? baseQId + '-' + (qIdx + 1) : baseQId;
            seenQIds[qId] = true;

            var ansIdx = Number(q.answerIndex);
            if (!Number.isInteger(ansIdx) || ansIdx < 0 || ansIdx > 3) {
              ansIdx = 0;
            }

            var qType = q.type === 'clinical' ? 'clinical' : 'concept';
            var qDiff = ['easy', 'medium', 'hard'].indexOf(q.difficulty) !== -1 ? q.difficulty : 'medium';

            var qObj = {
              id: qId,
              type: qType,
              difficulty: qDiff,
              stem: String(q.stem || '').trim(),
              options: stripOptionPrefixes(q.options),
              answerIndex: ansIdx,
              explanation: String(q.explanation || '').trim(),
              moduleId: modId,
              moduleName: modName,
              moduleShortName: modShort,
              moduleColor: modColor,
              lessonId: lesId,
              lessonTitle: lesTitle
            };
            questionsById[qId] = qObj;
            allQuestions.push(qObj);
            return qObj;
          });

        modFcCount += flashcards.length;
        modQCount += questions.length;

        var lessonObj = {
          id: lesId,
          title: lesTitle,
          moduleId: modId,
          moduleName: modName,
          moduleShortName: modShort,
          moduleColor: modColor,
          sourceFiles: sourceFiles,
          objectives: objectives,
          overview: lesOverview,
          sections: sections,
          clinicalPearls: clinicalPearls,
          flashcards: flashcards,
          questions: questions
        };

        lessonsById[lesId] = lessonObj;
        allLessons.push(lessonObj);
        normLessons.push(lessonObj);

        // Build Global Search Entries for Lesson
        var lessonText = [lesTitle, lesOverview].concat(objectives).join(' — ');
        searchEntries.push({
          kind: 'lesson',
          kindLabel: 'Bài giảng',
          moduleId: modId,
          moduleShortName: modShort,
          moduleColor: modColor,
          lessonId: lesId,
          title: lesTitle,
          text: lessonText,
          normTitle: normalizeVi(lesTitle),
          normText: normalizeVi(lessonText)
        });

        sections.forEach(function (sec) {
          var tableStrings = [];
          if (sec.table) {
            tableStrings.push(sec.table.headers.join(' | '));
            sec.table.rows.forEach(function (r) { tableStrings.push(r.join(' | ')); });
          }
          var secText = sec.bullets.concat(tableStrings).join(' • ');
          searchEntries.push({
            kind: 'lesson',
            kindLabel: sec.table ? 'Đề cương & Bảng' : 'Mục đề cương',
            moduleId: modId,
            moduleShortName: modShort,
            moduleColor: modColor,
            lessonId: lesId,
            targetDomId: sec.domId,
            title: lesTitle + ' › ' + sec.heading,
            text: secText || sec.heading,
            normTitle: normalizeVi(lesTitle + ' ' + sec.heading),
            normText: normalizeVi(secText)
          });
        });

        clinicalPearls.forEach(function (pearl, pIdx) {
          searchEntries.push({
            kind: 'pearl',
            kindLabel: 'Trọng tâm lâm sàng',
            moduleId: modId,
            moduleShortName: modShort,
            moduleColor: modColor,
            lessonId: lesId,
            targetDomId: 'pearls-' + lesId,
            title: lesTitle + ' — Điểm nhấn #' + (pIdx + 1),
            text: pearl,
            normTitle: normalizeVi(lesTitle),
            normText: normalizeVi(pearl)
          });
        });

        flashcards.forEach(function (fc) {
          searchEntries.push({
            kind: 'flashcard',
            kindLabel: 'Flashcard · ' + fc.tag,
            moduleId: modId,
            moduleShortName: modShort,
            moduleColor: modColor,
            lessonId: lesId,
            flashcardId: fc.id,
            title: fc.front,
            text: fc.back,
            normTitle: normalizeVi(fc.front),
            normText: normalizeVi(fc.back + ' ' + fc.tag)
          });
        });

        questions.forEach(function (q) {
          var qBody = q.options.join(' | ') + ' — Giải thích: ' + q.explanation;
          searchEntries.push({
            kind: 'question',
            kindLabel: q.type === 'clinical' ? 'Trắc nghiệm · Ca LS' : 'Trắc nghiệm · Lý thuyết',
            moduleId: modId,
            moduleShortName: modShort,
            moduleColor: modColor,
            lessonId: lesId,
            questionId: q.id,
            title: q.stem,
            text: qBody,
            normTitle: normalizeVi(q.stem),
            normText: normalizeVi(qBody)
          });
        });
      });

      modules.push({
        id: modId,
        name: modName,
        shortName: modShort,
        color: modColor,
        icon: modIcon,
        description: modDesc,
        lessons: normLessons,
        flashcardCount: modFcCount,
        questionCount: modQCount
      });
    });

    return {
      modules: modules,
      lessonsById: lessonsById,
      flashcardsById: flashcardsById,
      questionsById: questionsById,
      allLessons: allLessons,
      allFlashcards: allFlashcards,
      allQuestions: allQuestions,
      searchEntries: searchEntries
    };
  }

  /* ------------------------------------------------------------------------
     4. Pure Shuffling, Option Remapping & Stratified Exam Builder
     ------------------------------------------------------------------------ */
  function fisherYatesShuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function buildQuizItem(question, shouldShuffleOptions) {
    var indexed = question.options.map(function (text, origIdx) {
      return {
        text: text,
        origIdx: origIdx,
        isCorrect: origIdx === question.answerIndex
      };
    });

    var arranged = shouldShuffleOptions ? fisherYatesShuffle(indexed) : indexed;
    var newAnswerIndex = 0;
    for (var i = 0; i < arranged.length; i++) {
      if (arranged[i].isCorrect) {
        newAnswerIndex = i;
        break;
      }
    }

    return {
      questionId: question.id,
      moduleId: question.moduleId,
      moduleName: question.moduleName,
      moduleShortName: question.moduleShortName,
      moduleColor: question.moduleColor,
      lessonId: question.lessonId,
      lessonTitle: question.lessonTitle,
      type: question.type,
      difficulty: question.difficulty,
      stem: question.stem,
      options: arranged.map(function (o) { return o.text; }),
      origIndices: arranged.map(function (o) { return o.origIdx; }),
      answerIndex: newAnswerIndex,
      explanation: question.explanation,
      chosenIndex: null,
      flagged: false
    };
  }

  function sampleModuleStratified(mod, quota) {
    if (!mod || !mod.lessons || quota <= 0) return [];
    var buckets = fisherYatesShuffle(mod.lessons)
      .map(function (les) { return fisherYatesShuffle(les.questions); })
      .filter(function (b) { return b.length > 0; });

    if (buckets.length === 0) return [];

    var picked = [];
    var depth = 0;
    var addedInRound = true;

    while (picked.length < quota && addedInRound) {
      addedInRound = false;
      for (var i = 0; i < buckets.length && picked.length < quota; i++) {
        if (depth < buckets[i].length) {
          picked.push(buckets[i][depth]);
          addedInRound = true;
        }
      }
      depth++;
    }
    return picked;
  }

  function buildStratifiedExam(catalog, options) {
    var opts = options || {};
    var targetCount = Math.max(1, Number(opts.targetCount) || 60);
    var shuffleOptions = opts.shuffleOptions !== false;
    var shuffleQuestions = opts.shuffleQuestions !== false;
    var filterModuleId = opts.moduleId && opts.moduleId !== 'all' ? opts.moduleId : null;

    var activeModules = catalog.modules.filter(function (m) {
      if (filterModuleId && m.id !== filterModuleId) return false;
      return m.questionCount > 0;
    });

    if (activeModules.length === 0) return [];

    var quotas = Object.create(null);
    var baseQuota = Math.floor(targetCount / activeModules.length);
    var remainder = targetCount % activeModules.length;
    var shuffledMods = fisherYatesShuffle(activeModules);

    var allocated = 0;
    shuffledMods.forEach(function (m, idx) {
      var desired = baseQuota + (idx < remainder ? 1 : 0);
      var cap = Math.min(desired, m.questionCount);
      quotas[m.id] = cap;
      allocated += cap;
    });

    // Redistribute any shortfall if a module had fewer questions than its share
    var progress = true;
    while (allocated < targetCount && progress) {
      progress = false;
      for (var i = 0; i < shuffledMods.length && allocated < targetCount; i++) {
        var mod = shuffledMods[i];
        if (quotas[mod.id] < mod.questionCount) {
          quotas[mod.id]++;
          allocated++;
          progress = true;
        }
      }
    }

    var selectedQuestions = [];
    activeModules.forEach(function (m) {
      var drawn = sampleModuleStratified(m, quotas[m.id] || 0);
      selectedQuestions = selectedQuestions.concat(drawn);
    });

    var ordered = shuffleQuestions ? fisherYatesShuffle(selectedQuestions) : selectedQuestions;
    return ordered.map(function (q) { return buildQuizItem(q, shuffleOptions); });
  }

  function searchIndexQuery(searchEntries, rawQuery, typeFilter, limit) {
    var q = String(rawQuery || '').trim();
    var maxResults = limit || 45;
    if (!q) return [];

    var qLower = q.toLowerCase();
    var qNorm = normalizeVi(q);
    var tokens = qNorm.split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return [];

    var scored = [];
    for (var i = 0; i < searchEntries.length; i++) {
      var entry = searchEntries[i];
      if (typeFilter && typeFilter !== 'all' && entry.kind !== typeFilter) continue;

      var allMatch = true;
      for (var t = 0; t < tokens.length; t++) {
        if (entry.normTitle.indexOf(tokens[t]) === -1 && entry.normText.indexOf(tokens[t]) === -1) {
          allMatch = false;
          break;
        }
      }
      if (!allMatch) continue;

      var score = 0;
      if (entry.title.toLowerCase().indexOf(qLower) !== -1) score += 50;
      else if (entry.normTitle.indexOf(qNorm) !== -1) score += 35;

      if (entry.text.toLowerCase().indexOf(qLower) !== -1) score += 25;
      else if (entry.normText.indexOf(qNorm) !== -1) score += 15;

      if (entry.kind === 'lesson' && !entry.targetDomId) score += 8;
      if (entry.kind === 'pearl') score += 5;

      scored.push({ entry: entry, score: score });
    }

    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, maxResults).map(function (s) { return s.entry; });
  }

  /* ------------------------------------------------------------------------
     5. Persistent Progress Store (localStorage)
     ------------------------------------------------------------------------ */
  function createEmptyStore() {
    return {
      version: 1,
      updatedAt: new Date().toISOString(),
      completedLessons: {},
      lastStudiedLessonId: null,
      flashcards: {},
      questionStats: {},
      mistakes: {},
      bookmarks: {},
      examHistory: []
    };
  }

  function sanitizeStoreObject(raw) {
    var base = createEmptyStore();
    if (!raw || typeof raw !== 'object') return base;

    if (raw.completedLessons && typeof raw.completedLessons === 'object') {
      Object.keys(raw.completedLessons).forEach(function (k) {
        if (raw.completedLessons[k]) base.completedLessons[String(k)] = Number(raw.completedLessons[k]) || Date.now();
      });
    }

    if (typeof raw.lastStudiedLessonId === 'string' && raw.lastStudiedLessonId) {
      base.lastStudiedLessonId = raw.lastStudiedLessonId;
    }

    if (raw.flashcards && typeof raw.flashcards === 'object') {
      Object.keys(raw.flashcards).forEach(function (k) {
        var item = raw.flashcards[k];
        if (item && typeof item === 'object') {
          var st = Number(item.status);
          if (st === 1 || st === 2 || st === 3) {
            base.flashcards[String(k)] = {
              status: st,
              reps: Math.max(1, Number(item.reps) || 1),
              updatedAt: Number(item.updatedAt) || Date.now()
            };
          }
        }
      });
    }

    if (raw.questionStats && typeof raw.questionStats === 'object') {
      Object.keys(raw.questionStats).forEach(function (k) {
        var qs = raw.questionStats[k];
        if (qs && typeof qs === 'object') {
          base.questionStats[String(k)] = {
            attempts: Math.max(0, Number(qs.attempts) || 0),
            correct: Math.max(0, Number(qs.correct) || 0),
            lastCorrect: Boolean(qs.lastCorrect),
            lastAnsweredAt: Number(qs.lastAnsweredAt) || Date.now()
          };
        }
      });
    }

    if (raw.mistakes && typeof raw.mistakes === 'object') {
      Object.keys(raw.mistakes).forEach(function (k) {
        var m = raw.mistakes[k];
        if (m && typeof m === 'object') {
          base.mistakes[String(k)] = {
            wrongCount: Math.max(1, Number(m.wrongCount) || 1),
            streakRight: Math.max(0, Number(m.streakRight) || 0),
            addedAt: Number(m.addedAt) || Date.now(),
            lastWrongAt: Number(m.lastWrongAt) || Date.now()
          };
        }
      });
    }

    if (raw.bookmarks && typeof raw.bookmarks === 'object') {
      Object.keys(raw.bookmarks).forEach(function (k) {
        if (raw.bookmarks[k]) base.bookmarks[String(k)] = Number(raw.bookmarks[k]) || Date.now();
      });
    }

    if (Array.isArray(raw.examHistory)) {
      base.examHistory = raw.examHistory
        .filter(function (h) { return h && typeof h === 'object'; })
        .slice(0, 30)
        .map(function (h) {
          return {
            id: String(h.id || Date.now()),
            presetId: String(h.presetId || 'standard60'),
            title: String(h.title || 'Đề thi thử YCS4'),
            submittedAt: String(h.submittedAt || new Date().toISOString()),
            durationSec: Math.max(0, Number(h.durationSec) || 0),
            timeLimitSec: Math.max(0, Number(h.timeLimitSec) || 0),
            total: Math.max(1, Number(h.total) || 1),
            correct: Math.max(0, Number(h.correct) || 0),
            answered: Math.max(0, Number(h.answered) || 0),
            score10: Number(h.score10) || 0,
            moduleBreakdown: Array.isArray(h.moduleBreakdown) ? h.moduleBreakdown : []
          };
        });
    }

    return base;
  }

  function loadStore() {
    try {
      if (typeof localStorage === 'undefined') return createEmptyStore();
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyStore();
      return sanitizeStoreObject(JSON.parse(raw));
    } catch (e) {
      return createEmptyStore();
    }
  }

  function saveStore(store) {
    try {
      store.updatedAt = new Date().toISOString();
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      }
    } catch (e) {}
  }

  /* ------------------------------------------------------------------------
     6. Application Runtime State
     ------------------------------------------------------------------------ */
  var catalog = normalizeModules((typeof window !== 'undefined' && window.YCS4_MODULES) || []);
  var store = loadStore();

  var uiState = {
    currentView: 'dashboard',

    // Study Guide state
    studyModuleFilter: 'all',
    studySearchQuery: '',
    activeLessonId: catalog.allLessons[0] ? catalog.allLessons[0].id : null,
    pendingScrollDomId: null,

    // Flashcards state
    fcModuleFilter: 'all',
    fcLessonFilter: 'all',
    fcTagFilter: 'all',
    fcStatusFilter: 'all', // 'all' | 'unlearned' | 'review' | 'mastered'
    fcShuffle: false,
    fcDeckIds: [],
    fcIndex: 0,
    fcFlipped: false,
    fcNeedsRebuild: true,

    // Practice Quiz state
    practiceMode: 'config', // 'config' | 'session' | 'summary'
    practiceConfig: {
      moduleId: 'all',
      lessonId: 'all',
      qType: 'all',
      difficulty: 'all',
      count: '20', // '10' | '20' | '40' | 'all'
      shuffleQuestions: true,
      shuffleOptions: true
    },
    practiceSession: null, // { title, items: [], currentIndex: 0 }

    // Timed Mock Exam state
    examMode: 'lobby', // 'lobby' | 'running' | 'report'
    examModuleChoice: catalog.modules[0] ? catalog.modules[0].id : 'slb',
    examShuffleOptions: true,
    examSession: null, // { id, presetId, title, items, currentIndex, startTimeMs, endTimeMs, timeLimitSec, timerId, report, reviewFilter }

    // Mistake Bank & Bookmarks state
    mistakesTab: 'mistakes', // 'mistakes' | 'bookmarks'
    mistakesModuleFilter: 'all',
    mistakesLessonFilter: 'all',
    mistakeTrialAnswers: {}, // { [qId]: chosenOrigIdx }
    mistakesRevealAll: false,

    // Global Search Modal state
    searchOpen: false,
    searchQuery: '',
    searchTypeFilter: 'all',
    searchResults: [],
    searchActiveIdx: 0,

    // Confirm Dialog callback
    confirmCallback: null
  };

  if (store.lastStudiedLessonId && catalog.lessonsById[store.lastStudiedLessonId]) {
    uiState.activeLessonId = store.lastStudiedLessonId;
  }

  /* ------------------------------------------------------------------------
     7. Core Domain Mutations (Progress, SRS, Quiz Recording, Exam Grading)
     ------------------------------------------------------------------------ */
  function recordQuestionAttempt(qId, isCorrect) {
    var prev = store.questionStats[qId] || { attempts: 0, correct: 0, lastCorrect: false, lastAnsweredAt: 0 };
    prev.attempts += 1;
    if (isCorrect) prev.correct += 1;
    prev.lastCorrect = Boolean(isCorrect);
    prev.lastAnsweredAt = Date.now();
    store.questionStats[qId] = prev;

    if (!isCorrect) {
      var m = store.mistakes[qId] || { wrongCount: 0, streakRight: 0, addedAt: Date.now(), lastWrongAt: Date.now() };
      m.wrongCount += 1;
      m.streakRight = 0;
      m.lastWrongAt = Date.now();
      store.mistakes[qId] = m;
    } else if (store.mistakes[qId]) {
      store.mistakes[qId].streakRight = (store.mistakes[qId].streakRight || 0) + 1;
    }
    saveStore(store);
    updateHeaderMistakeBadge();
  }

  function removeQuestionFromMistakes(qId) {
    if (store.mistakes[qId]) {
      delete store.mistakes[qId];
      delete uiState.mistakeTrialAnswers[qId];
      saveStore(store);
      updateHeaderMistakeBadge();
      return true;
    }
    return false;
  }

  function toggleBookmark(qId) {
    if (store.bookmarks[qId]) {
      delete store.bookmarks[qId];
      saveStore(store);
      return false;
    }
    store.bookmarks[qId] = Date.now();
    saveStore(store);
    return true;
  }

  function toggleLessonCompleted(lessonId) {
    if (!catalog.lessonsById[lessonId]) return false;
    var nowDone = false;
    if (store.completedLessons[lessonId]) {
      delete store.completedLessons[lessonId];
    } else {
      store.completedLessons[lessonId] = Date.now();
      nowDone = true;
    }
    saveStore(store);
    return nowDone;
  }

  function rateFlashcard(fcId, status) {
    if (!catalog.flashcardsById[fcId]) return;
    var prev = store.flashcards[fcId] || { status: 0, reps: 0, updatedAt: 0 };
    store.flashcards[fcId] = {
      status: status,
      reps: prev.reps + 1,
      updatedAt: Date.now()
    };
    saveStore(store);
  }

  /* ------------------------------------------------------------------------
     8. Computed Analytics Helpers
     ------------------------------------------------------------------------ */
  function computeGlobalStats() {
    var totalLessons = catalog.allLessons.length;
    var completedLessons = catalog.allLessons.filter(function (l) {
      return Boolean(store.completedLessons[l.id]);
    }).length;

    var totalFc = catalog.allFlashcards.length;
    var masteredFc = 0;
    var reviewFc = 0;
    catalog.allFlashcards.forEach(function (fc) {
      var st = store.flashcards[fc.id] ? store.flashcards[fc.id].status : 0;
      if (st === 3) masteredFc++;
      else if (st === 1 || st === 2) reviewFc++;
    });

    var totalAttempts = 0;
    var totalCorrect = 0;
    var uniqueAnswered = 0;
    catalog.allQuestions.forEach(function (q) {
      var qs = store.questionStats[q.id];
      if (qs && qs.attempts > 0) {
        uniqueAnswered++;
        totalAttempts += qs.attempts;
        totalCorrect += qs.correct;
      }
    });

    var activeMistakeIds = Object.keys(store.mistakes).filter(function (id) {
      return Boolean(catalog.questionsById[id]);
    });
    var activeBookmarkIds = Object.keys(store.bookmarks).filter(function (id) {
      return Boolean(catalog.questionsById[id]);
    });

    return {
      totalLessons: totalLessons,
      completedLessons: completedLessons,
      totalFc: totalFc,
      masteredFc: masteredFc,
      reviewFc: reviewFc,
      totalQuestions: catalog.allQuestions.length,
      uniqueAnswered: uniqueAnswered,
      totalAttempts: totalAttempts,
      totalCorrect: totalCorrect,
      accuracyPct: pct(totalCorrect, totalAttempts),
      mistakeCount: activeMistakeIds.length,
      bookmarkCount: activeBookmarkIds.length
    };
  }

  function computeModuleStats(mod) {
    var doneLessons = mod.lessons.filter(function (l) { return Boolean(store.completedLessons[l.id]); }).length;
    var masteredFc = 0;
    var attempts = 0;
    var correct = 0;

    mod.lessons.forEach(function (les) {
      les.flashcards.forEach(function (fc) {
        if (store.flashcards[fc.id] && store.flashcards[fc.id].status === 3) masteredFc++;
      });
      les.questions.forEach(function (q) {
        var qs = store.questionStats[q.id];
        if (qs && qs.attempts > 0) {
          attempts += qs.attempts;
          correct += qs.correct;
        }
      });
    });

    return {
      doneLessons: doneLessons,
      totalLessons: mod.lessons.length,
      lessonPct: pct(doneLessons, mod.lessons.length),
      masteredFc: masteredFc,
      totalFc: mod.flashcardCount,
      fcPct: pct(masteredFc, mod.flashcardCount),
      attempts: attempts,
      correct: correct,
      accuracyPct: attempts > 0 ? pct(correct, attempts) : null
    };
  }

  function getWeakLessonsRecommendations(limit) {
    var scored = [];
    catalog.allLessons.forEach(function (les) {
      var attempts = 0;
      var correct = 0;
      var activeMistakes = 0;

      les.questions.forEach(function (q) {
        var qs = store.questionStats[q.id];
        if (qs && qs.attempts > 0) {
          attempts += qs.attempts;
          correct += qs.correct;
        }
        if (store.mistakes[q.id]) activeMistakes++;
      });

      var isCompleted = Boolean(store.completedLessons[les.id]);
      var acc = attempts > 0 ? pct(correct, attempts) : null;

      var priority = 0;
      if (activeMistakes > 0) priority += activeMistakes * 25;
      if (acc !== null && acc < 75) priority += (75 - acc);
      if (!isCompleted) priority += 10;

      if (priority > 0) {
        scored.push({
          lesson: les,
          activeMistakes: activeMistakes,
          attempts: attempts,
          accuracyPct: acc,
          isCompleted: isCompleted,
          priority: priority
        });
      }
    });

    scored.sort(function (a, b) { return b.priority - a.priority; });
    return scored.slice(0, limit || 5);
  }

  /* ------------------------------------------------------------------------
     9. UI Feedback Primitives (Toasts & Confirmation Modal)
     ------------------------------------------------------------------------ */
  function showToast(message, variant) {
    if (typeof document === 'undefined') return;
    var container = document.getElementById('toast-container');
    if (!container) return;

    var el = document.createElement('div');
    el.className = 'toast toast-' + (variant || 'success');
    el.textContent = message;
    container.appendChild(el);

    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3200);
  }

  function openConfirmDialog(opts) {
    if (typeof document === 'undefined') return;
    var modal = document.getElementById('confirm-modal');
    var titleEl = document.getElementById('confirm-modal-title');
    var msgEl = document.getElementById('confirm-modal-message');
    var okBtn = document.getElementById('confirm-modal-ok');
    var cancelBtn = document.getElementById('confirm-modal-cancel');
    if (!modal) return;

    titleEl.textContent = opts.title || 'Xác nhận';
    msgEl.textContent = opts.message || '';
    okBtn.textContent = opts.okLabel || 'Xác nhận';
    cancelBtn.textContent = opts.cancelLabel || 'Hủy';
    okBtn.className = 'btn ' + (opts.danger ? 'btn-danger-soft' : 'btn-primary');

    uiState.confirmCallback = opts.onConfirm || null;
    modal.hidden = false;
    okBtn.focus();
  }

  function closeConfirmDialog() {
    if (typeof document === 'undefined') return;
    var modal = document.getElementById('confirm-modal');
    if (modal) modal.hidden = true;
    uiState.confirmCallback = null;
  }

  function updateHeaderMistakeBadge() {
    if (typeof document === 'undefined') return;
    var badge = document.getElementById('nav-mistake-badge');
    if (!badge) return;
    var count = Object.keys(store.mistakes).filter(function (id) {
      return Boolean(catalog.questionsById[id]);
    }).length;
    if (count > 0) {
      badge.textContent = String(count);
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }
  }

  function updateNavHighlight() {
    if (typeof document === 'undefined') return;
    var tabs = document.querySelectorAll('.nav-tab[data-view]');
    tabs.forEach(function (tab) {
      var active = tab.getAttribute('data-view') === uiState.currentView;
      tab.classList.toggle('is-active', active);
      if (active) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });
  }

  function renderActiveExamBannerHtml() {
    if (
      uiState.currentView === 'exam' ||
      uiState.examMode !== 'running' ||
      !uiState.examSession
    ) {
      return '';
    }
    var remSec = Math.max(0, Math.ceil((uiState.examSession.endTimeMs - Date.now()) / 1000));
    return (
      '<div class="card" style="padding:12px 18px;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-color:var(--warning);">' +
        '<div style="display:flex;align-items:center;gap:10px;font-weight:700;font-size:0.9rem;">' +
          '<span class="badge badge-warning">Đang thi thử</span>' +
          '<span>' + escapeHtml(uiState.examSession.title) + ' — Còn lại <strong id="bg-exam-timer">' + formatDuration(remSec) + '</strong></span>' +
        '</div>' +
        '<button type="button" class="btn btn-primary btn-sm" data-action="goto-view" data-view="exam">Quay lại bài thi</button>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------------
     10. View 1: Tổng quan (Dashboard) Renderer
     ------------------------------------------------------------------------ */
  function renderDashboardView() {
    var stats = computeGlobalStats();
    var resumeLesson = (store.lastStudiedLessonId && catalog.lessonsById[store.lastStudiedLessonId])
      ? catalog.lessonsById[store.lastStudiedLessonId]
      : catalog.allLessons[0];

    var heroHtml =
      '<section class="hero-banner">' +
        '<div class="hero-content">' +
          '<div class="hero-eyebrow">' + getIconSvg('activity') + '<span>Khoa Răng Hàm Mặt · Đại học Phenikaa</span></div>' +
          '<h1 class="hero-title">YCS4 — Công cụ Ôn thi Kết thúc Học phần</h1>' +
          '<p class="hero-desc">Hệ thống hóa toàn bộ bài giảng Sinh lý bệnh, Hóa sinh lâm sàng, Dược lý và Bệnh học &amp; Giải phẫu bệnh với đề cương trọng tâm, Flashcards chủ động (SRS), ngân hàng câu sai và phòng thi thử bấm giờ.</p>' +
        '</div>' +
        '<div class="hero-actions">' +
          '<button type="button" class="btn btn-primary btn-lg" data-action="quick-mock-60">' + getIconSvg('timer') + '<span>Thi thử Đề chuẩn (60 câu)</span></button>' +
          (resumeLesson
            ? '<button type="button" class="btn btn-secondary btn-lg" data-action="open-lesson" data-lesson-id="' + escapeHtml(resumeLesson.id) + '">' + getIconSvg('book') + '<span>' + (store.lastStudiedLessonId ? 'Tiếp tục Đề cương' : 'Đọc Đề cương') + '</span></button>'
            : '') +
          '<a href="' + DRIVE_FOLDER_URL + '" target="_blank" rel="noopener noreferrer" class="btn btn-subtle btn-lg">' + getIconSvg('external') + '<span>Tài liệu gốc Google Drive</span></a>' +
        '</div>' +
      '</section>';

    var lessonPct = pct(stats.completedLessons, stats.totalLessons);
    var fcPct = pct(stats.masteredFc, stats.totalFc);

    var kpiHtml =
      '<section class="kpi-grid" aria-label="Chỉ số học tập tổng quan">' +
        '<div class="card kpi-card is-clickable" data-action="goto-view" data-view="study">' +
          '<div class="kpi-top"><span class="kpi-label">Tổng số bài giảng</span><span class="kpi-icon" style="background:var(--primary-soft);color:var(--primary);">' + getIconSvg('book') + '</span></div>' +
          '<div class="kpi-value">' + stats.totalLessons + ' bài</div>' +
          '<div class="kpi-sub">' + catalog.modules.length + ' phân môn · ' + stats.totalQuestions + ' câu trắc nghiệm</div>' +
        '</div>' +

        '<div class="card kpi-card is-clickable" data-action="goto-view" data-view="study">' +
          '<div class="kpi-top"><span class="kpi-label">Tiến độ đọc đề cương</span><span class="kpi-icon" style="background:var(--success-soft);color:var(--success);">' + getIconSvg('target') + '</span></div>' +
          '<div class="kpi-value">' + stats.completedLessons + '/' + stats.totalLessons + ' <span style="font-size:0.95rem;color:var(--text-muted);">(' + lessonPct + '%)</span></div>' +
          '<div class="progress-track"><div class="progress-fill" style="width:' + lessonPct + '%;background:var(--success);"></div></div>' +
        '</div>' +

        '<div class="card kpi-card is-clickable" data-action="goto-view" data-view="flashcards">' +
          '<div class="kpi-top"><span class="kpi-label">Flashcards đã thuộc</span><span class="kpi-icon" style="background:var(--purple-soft);color:var(--purple);">' + getIconSvg('cards') + '</span></div>' +
          '<div class="kpi-value">' + stats.masteredFc + '/' + stats.totalFc + ' <span style="font-size:0.95rem;color:var(--text-muted);">(' + fcPct + '%)</span></div>' +
          '<div class="kpi-sub">' + stats.reviewFc + ' thẻ đánh dấu cần ôn lại</div>' +
        '</div>' +

        '<div class="card kpi-card is-clickable" data-action="goto-view" data-view="practice">' +
          '<div class="kpi-top"><span class="kpi-label">Độ chính xác trắc nghiệm</span><span class="kpi-icon" style="background:var(--warning-soft);color:var(--warning);">' + getIconSvg('check-square') + '</span></div>' +
          '<div class="kpi-value">' + (stats.totalAttempts > 0 ? stats.accuracyPct + '%' : '—') + '</div>' +
          '<div class="kpi-sub">' + stats.totalCorrect + '/' + stats.totalAttempts + ' lượt đúng · ' + stats.uniqueAnswered + '/' + stats.totalQuestions + ' câu đã làm</div>' +
        '</div>' +

        '<div class="card kpi-card is-clickable" data-action="goto-view" data-view="mistakes">' +
          '<div class="kpi-top"><span class="kpi-label">Ngân hàng câu sai</span><span class="kpi-icon" style="background:var(--danger-soft);color:var(--danger);">' + getIconSvg('alert') + '</span></div>' +
          '<div class="kpi-value" style="color:' + (stats.mistakeCount > 0 ? 'var(--danger)' : 'var(--text-primary)') + ';">' + stats.mistakeCount + ' câu</div>' +
          '<div class="kpi-sub">' + stats.bookmarkCount + ' câu gắn sao ★ đánh dấu</div>' +
        '</div>' +
      '</section>';

    // 4 Subject Blocks (canonical 4 + any extras)
    var loadedById = Object.create(null);
    catalog.modules.forEach(function (m) { loadedById[m.id] = m; });
    var blockIds = CANONICAL_ORDER.slice();
    catalog.modules.forEach(function (m) {
      if (blockIds.indexOf(m.id) === -1) blockIds.push(m.id);
    });

    var moduleCardsHtml = blockIds.map(function (modId) {
      var mod = loadedById[modId];
      if (!mod) {
        var def = CANONICAL_DEFAULTS[modId];
        return (
          '<article class="card module-card" style="opacity:0.7;">' +
            '<div class="module-accent-bar" style="background:' + escapeHtml(def.color) + ';"></div>' +
            '<div class="module-card-head">' +
              '<div class="module-icon-box" style="background:' + hexToRgba(def.color, 0.14) + ';color:' + escapeHtml(def.color) + ';">' + getIconSvg(def.icon) + '</div>' +
              '<div class="module-head-info">' +
                '<div class="module-title-row"><h3 class="module-name">' + escapeHtml(def.name) + '</h3><span class="badge badge-neutral">Chưa nạp dữ liệu</span></div>' +
                '<p class="module-desc">' + escapeHtml(def.description) + '</p>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }

      var ms = computeModuleStats(mod);
      var firstLessonId = mod.lessons[0] ? mod.lessons[0].id : '';
      // Prefer first uncompleted lesson for "Đọc đề cương"
      for (var i = 0; i < mod.lessons.length; i++) {
        if (!store.completedLessons[mod.lessons[i].id]) {
          firstLessonId = mod.lessons[i].id;
          break;
        }
      }

      return (
        '<article class="card module-card">' +
          '<div class="module-accent-bar" style="background:' + escapeHtml(mod.color) + ';"></div>' +
          '<div class="module-card-head">' +
            '<div class="module-icon-box" style="background:' + hexToRgba(mod.color, 0.14) + ';color:' + escapeHtml(mod.color) + ';">' + getIconSvg(mod.icon) + '</div>' +
            '<div class="module-head-info">' +
              '<div class="module-title-row">' +
                '<h3 class="module-name">' + escapeHtml(mod.name) + '</h3>' +
                '<span class="badge" style="background:' + hexToRgba(mod.color, 0.14) + ';color:' + escapeHtml(mod.color) + ';">' + escapeHtml(mod.shortName) + '</span>' +
              '</div>' +
              '<p class="module-desc">' + escapeHtml(mod.description) + '</p>' +
            '</div>' +
          '</div>' +

          '<div class="module-counts-row">' +
            '<span class="badge badge-neutral">' + mod.lessons.length + ' bài giảng</span>' +
            '<span class="badge badge-neutral">' + mod.flashcardCount + ' flashcards</span>' +
            '<span class="badge badge-neutral">' + mod.questionCount + ' câu trắc nghiệm</span>' +
          '</div>' +

          '<div class="module-metrics-grid">' +
            '<div class="module-metric-item">' +
              '<div class="module-metric-head"><span>Đề cương</span><span>' + ms.doneLessons + '/' + ms.totalLessons + '</span></div>' +
              '<div class="progress-track"><div class="progress-fill" style="width:' + ms.lessonPct + '%;background:' + escapeHtml(mod.color) + ';"></div></div>' +
            '</div>' +
            '<div class="module-metric-item">' +
              '<div class="module-metric-head"><span>Flashcards</span><span>' + ms.masteredFc + '/' + ms.totalFc + '</span></div>' +
              '<div class="progress-track"><div class="progress-fill" style="width:' + ms.fcPct + '%;background:' + escapeHtml(mod.color) + ';"></div></div>' +
            '</div>' +
            '<div class="module-metric-item">' +
              '<div class="module-metric-head"><span>Trắc nghiệm</span><span>' + (ms.accuracyPct !== null ? ms.accuracyPct + '%' : '—') + '</span></div>' +
              '<div class="progress-track"><div class="progress-fill" style="width:' + (ms.accuracyPct || 0) + '%;background:' + escapeHtml(mod.color) + ';"></div></div>' +
            '</div>' +
          '</div>' +

          '<div class="module-actions-row">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-action="module-study" data-module-id="' + escapeHtml(mod.id) + '" data-lesson-id="' + escapeHtml(firstLessonId) + '"' + (!firstLessonId ? ' disabled' : '') + '>' + getIconSvg('book') + '<span>Đọc đề cương</span></button>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-action="module-flashcards" data-module-id="' + escapeHtml(mod.id) + '"' + (!mod.flashcardCount ? ' disabled' : '') + '>' + getIconSvg('cards') + '<span>Học Flashcards</span></button>' +
            '<button type="button" class="btn btn-primary btn-sm" data-action="module-practice" data-module-id="' + escapeHtml(mod.id) + '"' + (!mod.questionCount ? ' disabled' : '') + '>' + getIconSvg('check-square') + '<span>Luyện trắc nghiệm</span></button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    var modulesSectionHtml =
      '<section aria-label="4 Khối kiến thức YCS4">' +
        '<div class="section-header-row">' +
          '<h2 class="section-title">' + getIconSvg('target') + '<span>4 Phân môn Kết thúc Học phần YCS4</span></h2>' +
        '</div>' +
        '<div class="modules-grid">' + moduleCardsHtml + '</div>' +
      '</section>';

    // Weakest lessons panel
    var weakRecs = getWeakLessonsRecommendations(5);
    var weakListHtml = '';
    if (catalog.allLessons.length === 0) {
      weakListHtml = '<p style="color:var(--text-muted);margin:0;">Chưa có dữ liệu bài giảng.</p>';
    } else if (weakRecs.length === 0) {
      weakListHtml = '<div style="padding:18px;border-radius:12px;background:var(--success-soft);color:var(--success-text);font-weight:600;">Tuyệt vời! Bạn đã hoàn thành tất cả bài giảng và chưa có bài nào dưới ngưỡng an toàn.</div>';
    } else {
      weakListHtml = '<div class="weak-lesson-list">' + weakRecs.map(function (item) {
        var les = item.lesson;
        var badges = [];
        if (item.activeMistakes > 0) {
          badges.push('<span class="badge badge-danger">' + item.activeMistakes + ' câu đang sai</span>');
        }
        if (item.accuracyPct !== null) {
          var cls = item.accuracyPct < 60 ? 'badge-danger' : (item.accuracyPct < 80 ? 'badge-warning' : 'badge-success');
          badges.push('<span class="badge ' + cls + '">Chính xác ' + item.accuracyPct + '%</span>');
        }
        if (!item.isCompleted) {
          badges.push('<span class="badge badge-neutral">Chưa đọc xong đề cương</span>');
        }
        return (
          '<div class="weak-lesson-item">' +
            '<div class="weak-lesson-info">' +
              '<div class="weak-lesson-title">' +
                '<span class="badge" style="margin-right:6px;background:' + hexToRgba(les.moduleColor, 0.14) + ';color:' + escapeHtml(les.moduleColor) + ';">' + escapeHtml(les.moduleShortName) + '</span>' +
                escapeHtml(les.title) +
              '</div>' +
              '<div class="weak-lesson-meta">' + badges.join('') + '</div>' +
            '</div>' +
            '<div class="weak-lesson-actions">' +
              '<button type="button" class="btn btn-secondary btn-sm" data-action="open-lesson" data-lesson-id="' + escapeHtml(les.id) + '">Đề cương</button>' +
              '<button type="button" class="btn btn-primary btn-sm" data-action="practice-lesson" data-module-id="' + escapeHtml(les.moduleId) + '" data-lesson-id="' + escapeHtml(les.id) + '">Luyện câu hỏi</button>' +
            '</div>' +
          '</div>'
        );
      }).join('') + '</div>';
    }

    // Recent exam history + backup/restore
    var historyHtml = '';
    if (!store.examHistory || store.examHistory.length === 0) {
      historyHtml =
        '<div style="padding:20px;border-radius:12px;background:var(--bg-subtle);text-align:center;color:var(--text-muted);font-size:0.88rem;">' +
          '<p style="margin:0 0 10px;">Bạn chưa có lượt Thi thử bấm giờ nào được lưu.</p>' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="quick-mock-60">Làm thử Đề chuẩn 60 câu</button>' +
        '</div>';
    } else {
      historyHtml = '<div class="exam-history-list">' + store.examHistory.slice(0, 5).map(function (h) {
        var s10 = Number(h.score10 || 0).toFixed(2);
        var p = pct(h.correct, h.total);
        var scoreColor = h.score10 >= 8 ? 'background:var(--success-soft);color:var(--success-text);'
          : (h.score10 >= 5 ? 'background:var(--primary-soft);color:var(--primary-soft-text);'
            : 'background:var(--danger-soft);color:var(--danger-text);');
        return (
          '<div class="history-item">' +
            '<div>' +
              '<div style="font-weight:700;font-size:0.9rem;">' + escapeHtml(h.title) + '</div>' +
              '<div style="font-size:0.77rem;color:var(--text-muted);">' +
                escapeHtml(formatDateTimeVi(h.submittedAt)) + ' · Đúng ' + h.correct + '/' + h.total + ' (' + p + '%) · ' + formatDuration(h.durationSec) +
              '</div>' +
            '</div>' +
            '<div class="history-score-pill" style="' + scoreColor + '">' + s10 + '/10</div>' +
          '</div>'
        );
      }).join('') + '</div>';
    }

    var bottomGridHtml =
      '<section class="dashboard-bottom-grid">' +
        '<div class="card panel-card">' +
          '<div class="section-header-row" style="margin-bottom:4px;">' +
            '<h2 class="section-title">' + getIconSvg('zap') + '<span>Bài cần ưu tiên ôn lại</span></h2>' +
            '<span class="badge badge-warning">Đề xuất thông minh</span>' +
          '</div>' +
          weakListHtml +
        '</div>' +

        '<div class="card panel-card">' +
          '<div class="section-header-row" style="margin-bottom:4px;">' +
            '<h2 class="section-title">' + getIconSvg('timer') + '<span>Lịch sử thi thử &amp; Quản lý tiến độ</span></h2>' +
          '</div>' +
          historyHtml +
          '<div class="backup-toolbar">' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
              '<button type="button" class="btn btn-secondary btn-sm" data-action="export-progress">' + getIconSvg('download') + '<span>Xuất tiến độ (JSON)</span></button>' +
              '<button type="button" class="btn btn-secondary btn-sm" data-action="trigger-import-progress">' + getIconSvg('upload') + '<span>Nhập tiến độ</span></button>' +
            '</div>' +
            '<button type="button" class="btn btn-danger-soft btn-sm" data-action="reset-progress">Đặt lại tiến độ</button>' +
          '</div>' +
        '</div>' +
      '</section>';

    return renderActiveExamBannerHtml() + heroHtml + kpiHtml + modulesSectionHtml + bottomGridHtml;
  }

  /* ------------------------------------------------------------------------
     11. View 2: Đề cương Trọng tâm (Study Guide) Renderer
     ------------------------------------------------------------------------ */
  function renderStudyView() {
    if (catalog.allLessons.length === 0) {
      return renderActiveExamBannerHtml() +
        '<div class="card empty-state-card"><h3>Chưa có dữ liệu đề cương</h3><p>Vui lòng kiểm tra các tệp dữ liệu trong thư mục <code>data/</code>.</p></div>';
    }

    if (!uiState.activeLessonId || !catalog.lessonsById[uiState.activeLessonId]) {
      uiState.activeLessonId = catalog.allLessons[0].id;
    }

    var activeLesson = catalog.lessonsById[uiState.activeLessonId];
    var qNorm = normalizeVi(uiState.studySearchQuery);

    var pillsHtml =
      '<button type="button" class="filter-pill ' + (uiState.studyModuleFilter === 'all' ? 'is-active' : '') + '" data-action="study-mod-filter" data-module-id="all">Tất cả</button>' +
      catalog.modules.map(function (m) {
        return '<button type="button" class="filter-pill ' + (uiState.studyModuleFilter === m.id ? 'is-active' : '') + '" data-action="study-mod-filter" data-module-id="' + escapeHtml(m.id) + '">' + escapeHtml(m.shortName) + '</button>';
      }).join('');

    var groupsHtml = catalog.modules
      .filter(function (m) { return uiState.studyModuleFilter === 'all' || m.id === uiState.studyModuleFilter; })
      .map(function (mod) {
        var filteredLessons = mod.lessons.filter(function (les) {
          if (!qNorm) return true;
          return normalizeVi(les.title).indexOf(qNorm) !== -1 || normalizeVi(les.id).indexOf(qNorm) !== -1;
        });
        if (filteredLessons.length === 0) return '';

        var doneInMod = mod.lessons.filter(function (l) { return Boolean(store.completedLessons[l.id]); }).length;
        var items = filteredLessons.map(function (les) {
          var isDone = Boolean(store.completedLessons[les.id]);
          var isActive = les.id === activeLesson.id;
          return (
            '<button type="button" class="lesson-nav-btn ' + (isActive ? 'is-active' : '') + '" data-action="select-study-lesson" data-lesson-id="' + escapeHtml(les.id) + '">' +
              '<span class="lesson-check-dot ' + (isDone ? 'is-done' : '') + '">' + (isDone ? '✓' : '') + '</span>' +
              '<span>' + escapeHtml(les.title) + '</span>' +
            '</button>'
          );
        }).join('');

        return (
          '<div class="sidebar-module-group">' +
            '<div class="sidebar-module-group-title">' +
              '<span style="color:' + escapeHtml(mod.color) + ';">' + escapeHtml(mod.name) + '</span>' +
              '<span>' + doneInMod + '/' + mod.lessons.length + '</span>' +
            '</div>' +
            items +
          '</div>'
        );
      }).join('');

    if (!groupsHtml) {
      groupsHtml = '<div style="padding:16px;text-align:center;color:var(--text-muted);font-size:0.85rem;">Không tìm thấy bài học khớp bộ lọc.</div>';
    }

    var isCompleted = Boolean(store.completedLessons[activeLesson.id]);

    var sourceChipsHtml = activeLesson.sourceFiles.length > 0
      ? '<div class="source-files-bar">' +
          '<span style="font-size:0.78rem;font-weight:700;color:var(--text-muted);">Tài liệu gốc:</span>' +
          activeLesson.sourceFiles.map(function (sf) {
            return (
              '<a href="' + escapeHtml(sf.url) + '" target="_blank" rel="noopener noreferrer" class="source-chip">' +
                getIconSvg('file') +
                '<span>' + escapeHtml(sf.name) + '</span>' +
                getIconSvg('external') +
              '</a>'
            );
          }).join('') +
        '</div>'
      : '';

    var objectivesHtml = activeLesson.objectives.length > 0
      ? '<div class="objectives-box">' +
          '<h3 class="box-heading">' + getIconSvg('target') + '<span>Mục tiêu học tập</span></h3>' +
          '<ul class="objectives-list">' +
            activeLesson.objectives.map(function (o) { return '<li>' + escapeHtml(o) + '</li>'; }).join('') +
          '</ul>' +
        '</div>'
      : '';

    var overviewHtml = activeLesson.overview
      ? '<div class="overview-box"><strong>Tổng quan cốt lõi:</strong> ' + escapeHtml(activeLesson.overview) + '</div>'
      : '';

    var tocHtml = activeLesson.sections.length >= 2
      ? '<nav class="toc-pills" aria-label="Mục lục bài học">' +
          activeLesson.sections.map(function (sec) {
            return '<a href="#' + escapeHtml(sec.domId) + '" class="toc-pill">' + escapeHtml(sec.heading) + '</a>';
          }).join('') +
          (activeLesson.clinicalPearls.length > 0
            ? '<a href="#pearls-' + escapeHtml(activeLesson.id) + '" class="toc-pill" style="color:var(--warning-text);background:var(--warning-soft);">⚡ Trọng tâm thi</a>'
            : '') +
        '</nav>'
      : '';

    var sectionsHtml = '<div class="study-sections">' + activeLesson.sections.map(function (sec) {
      var bulletsHtml = sec.bullets.length > 0
        ? '<ul class="study-bullets">' + sec.bullets.map(function (b) {
            return '<li>' + formatStudyBullet(b) + '</li>';
          }).join('') + '</ul>'
        : '';

      var tableHtml = '';
      if (sec.table) {
        var thead = sec.table.headers.length > 0
          ? '<thead><tr>' + sec.table.headers.map(function (h) { return '<th>' + escapeHtml(h) + '</th>'; }).join('') + '</tr></thead>'
          : '';
        var tbody = '<tbody>' + sec.table.rows.map(function (row) {
          return '<tr>' + row.map(function (cell) { return '<td>' + escapeHtml(cell) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody>';
        tableHtml = '<div class="study-table-wrap"><table class="study-table">' + thead + tbody + '</table></div>';
      }

      return (
        '<section class="study-section-card" id="' + escapeHtml(sec.domId) + '">' +
          '<h3 class="study-section-heading">' + escapeHtml(sec.heading) + '</h3>' +
          bulletsHtml +
          tableHtml +
        '</section>'
      );
    }).join('') + '</div>';

    var pearlsHtml = activeLesson.clinicalPearls.length > 0
      ? '<section class="pearls-box" id="pearls-' + escapeHtml(activeLesson.id) + '">' +
          '<h3 class="box-heading">' + getIconSvg('zap') + '<span>Trọng tâm thi &amp; Liên hệ lâm sàng</span></h3>' +
          '<ul class="pearls-list">' +
            activeLesson.clinicalPearls.map(function (p) { return '<li>' + formatStudyBullet(p) + '</li>'; }).join('') +
          '</ul>' +
        '</section>'
      : '';

    // Prev / Next lesson across catalog.allLessons
    var curGlobalIdx = catalog.allLessons.findIndex(function (l) { return l.id === activeLesson.id; });
    var prevLesson = curGlobalIdx > 0 ? catalog.allLessons[curGlobalIdx - 1] : null;
    var nextLesson = curGlobalIdx >= 0 && curGlobalIdx < catalog.allLessons.length - 1 ? catalog.allLessons[curGlobalIdx + 1] : null;

    var completeBtnHtml =
      '<button type="button" class="btn ' + (isCompleted ? 'btn-success' : 'btn-secondary') + ' btn-sm" data-action="toggle-lesson-done" data-lesson-id="' + escapeHtml(activeLesson.id) + '">' +
        '<span>' + (isCompleted ? '✓ Đã hoàn thành bài học' : '○ Đánh dấu đã hoàn thành') + '</span>' +
      '</button>';

    return (
      renderActiveExamBannerHtml() +
      '<div class="study-layout">' +
        '<aside class="card study-sidebar" aria-label="Danh sách bài giảng">' +
          '<div class="study-sidebar-top">' +
            '<div class="module-filter-pills">' + pillsHtml + '</div>' +
            '<input type="search" class="form-input" id="study-sidebar-search" placeholder="Lọc nhanh tên bài học..." value="' + escapeHtml(uiState.studySearchQuery) + '" />' +
          '</div>' +
          '<div class="study-lesson-list">' + groupsHtml + '</div>' +
        '</aside>' +

        '<article class="card study-reader">' +
          '<div class="reader-top-bar">' +
            '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<span class="badge" style="background:' + hexToRgba(activeLesson.moduleColor, 0.15) + ';color:' + escapeHtml(activeLesson.moduleColor) + ';">' + escapeHtml(activeLesson.moduleName) + '</span>' +
              '<span class="badge badge-neutral">Mã bài: ' + escapeHtml(activeLesson.id) + '</span>' +
            '</div>' +
            '<div class="reader-actions">' +
              completeBtnHtml +
              '<button type="button" class="btn btn-secondary btn-sm" data-action="flashcards-lesson" data-module-id="' + escapeHtml(activeLesson.moduleId) + '" data-lesson-id="' + escapeHtml(activeLesson.id) + '">' + getIconSvg('cards') + '<span>Flashcards (' + activeLesson.flashcards.length + ')</span></button>' +
              '<button type="button" class="btn btn-primary btn-sm" data-action="practice-lesson" data-module-id="' + escapeHtml(activeLesson.moduleId) + '" data-lesson-id="' + escapeHtml(activeLesson.id) + '">' + getIconSvg('check-square') + '<span>Trắc nghiệm (' + activeLesson.questions.length + ')</span></button>' +
            '</div>' +
          '</div>' +

          '<h1 class="reader-title">' + escapeHtml(activeLesson.title) + '</h1>' +
          sourceChipsHtml +
          overviewHtml +
          objectivesHtml +
          tocHtml +
          sectionsHtml +
          pearlsHtml +

          '<div class="reader-footer-nav">' +
            '<div>' +
              (prevLesson
                ? '<button type="button" class="btn btn-secondary btn-sm" data-action="select-study-lesson" data-lesson-id="' + escapeHtml(prevLesson.id) + '">← ' + escapeHtml(prevLesson.title) + '</button>'
                : '') +
            '</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
              completeBtnHtml +
              (nextLesson
                ? '<button type="button" class="btn btn-primary btn-sm" data-action="select-study-lesson" data-lesson-id="' + escapeHtml(nextLesson.id) + '">Bài tiếp: ' + escapeHtml(nextLesson.title) + ' →</button>'
                : '') +
            '</div>' +
          '</div>' +
        '</article>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------------
     12. View 3: Flashcards Thông minh (SRS) Renderer
     ------------------------------------------------------------------------ */
  function getFilteredFlashcardsPool() {
    return catalog.allFlashcards.filter(function (fc) {
      if (uiState.fcModuleFilter !== 'all' && fc.moduleId !== uiState.fcModuleFilter) return false;
      if (uiState.fcLessonFilter !== 'all' && fc.lessonId !== uiState.fcLessonFilter) return false;
      if (uiState.fcTagFilter !== 'all' && fc.tag !== uiState.fcTagFilter) return false;
      return true;
    });
  }

  function rebuildFlashcardDeck(preserveCurrentId) {
    var basePool = getFilteredFlashcardsPool();
    var filtered = basePool.filter(function (fc) {
      var st = store.flashcards[fc.id] ? store.flashcards[fc.id].status : 0;
      if (uiState.fcStatusFilter === 'unlearned') return st === 0;
      if (uiState.fcStatusFilter === 'review') return st === 1 || st === 2;
      if (uiState.fcStatusFilter === 'mastered') return st === 3;
      return true;
    });

    var ids = filtered.map(function (fc) { return fc.id; });
    if (uiState.fcShuffle) {
      ids = fisherYatesShuffle(ids);
    }

    uiState.fcDeckIds = ids;
    uiState.fcNeedsRebuild = false;
    uiState.fcFlipped = false;

    if (preserveCurrentId) {
      var idx = ids.indexOf(preserveCurrentId);
      if (idx !== -1) {
        uiState.fcIndex = idx;
        return;
      }
    }
    if (uiState.fcIndex >= ids.length) {
      uiState.fcIndex = Math.max(0, ids.length - 1);
    }
  }

  function renderFlashcardsView() {
    if (catalog.allFlashcards.length === 0) {
      return renderActiveExamBannerHtml() +
        '<div class="card empty-state-card"><h3>Chưa có dữ liệu Flashcards</h3><p>Các thẻ ghi nhớ sẽ xuất hiện ngay khi học liệu được nạp.</p></div>';
    }

    // Available lessons & tags for current dropdown filters
    var availableLessons = catalog.allLessons.filter(function (l) {
      return uiState.fcModuleFilter === 'all' || l.moduleId === uiState.fcModuleFilter;
    });
    if (uiState.fcLessonFilter !== 'all' && !availableLessons.some(function (l) { return l.id === uiState.fcLessonFilter; })) {
      uiState.fcLessonFilter = 'all';
      uiState.fcNeedsRebuild = true;
    }

    var tagSet = Object.create(null);
    catalog.allFlashcards.forEach(function (fc) {
      if (uiState.fcModuleFilter !== 'all' && fc.moduleId !== uiState.fcModuleFilter) return;
      if (uiState.fcLessonFilter !== 'all' && fc.lessonId !== uiState.fcLessonFilter) return;
      if (fc.tag) tagSet[fc.tag] = true;
    });
    var availableTags = Object.keys(tagSet).sort();
    if (uiState.fcTagFilter !== 'all' && !tagSet[uiState.fcTagFilter]) {
      uiState.fcTagFilter = 'all';
      uiState.fcNeedsRebuild = true;
    }

    if (uiState.fcNeedsRebuild) {
      rebuildFlashcardDeck();
    }

    var pool = getFilteredFlashcardsPool();
    var countUnlearned = 0;
    var countReview = 0;
    var countMastered = 0;
    pool.forEach(function (fc) {
      var st = store.flashcards[fc.id] ? store.flashcards[fc.id].status : 0;
      if (st === 0) countUnlearned++;
      else if (st === 1 || st === 2) countReview++;
      else if (st === 3) countMastered++;
    });

    var toolbarHtml =
      '<section class="card fc-toolbar" aria-label="Bộ lọc Flashcards">' +
        '<div class="fc-filters-grid">' +
          '<div>' +
            '<label class="form-label" for="fc-mod-select">Phân môn</label>' +
            '<select id="fc-mod-select" class="form-select">' +
              '<option value="all"' + (uiState.fcModuleFilter === 'all' ? ' selected' : '') + '>Tất cả phân môn (' + catalog.allFlashcards.length + ' thẻ)</option>' +
              catalog.modules.map(function (m) {
                return '<option value="' + escapeHtml(m.id) + '"' + (uiState.fcModuleFilter === m.id ? ' selected' : '') + '>' + escapeHtml(m.name) + ' (' + m.flashcardCount + ')</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<div>' +
            '<label class="form-label" for="fc-les-select">Bài học</label>' +
            '<select id="fc-les-select" class="form-select">' +
              '<option value="all"' + (uiState.fcLessonFilter === 'all' ? ' selected' : '') + '>Tất cả bài học</option>' +
              availableLessons.map(function (l) {
                return '<option value="' + escapeHtml(l.id) + '"' + (uiState.fcLessonFilter === l.id ? ' selected' : '') + '>[' + escapeHtml(l.moduleShortName) + '] ' + escapeHtml(l.title) + ' (' + l.flashcards.length + ')</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<div>' +
            '<label class="form-label" for="fc-tag-select">Chủ đề / Tag</label>' +
            '<select id="fc-tag-select" class="form-select">' +
              '<option value="all"' + (uiState.fcTagFilter === 'all' ? ' selected' : '') + '>Tất cả chủ đề</option>' +
              availableTags.map(function (t) {
                return '<option value="' + escapeHtml(t) + '"' + (uiState.fcTagFilter === t ? ' selected' : '') + '>' + escapeHtml(t) + '</option>';
              }).join('') +
            '</select>' +
          '</div>' +
        '</div>' +

        '<div class="fc-status-row">' +
          '<div class="segmented-pills">' +
            '<button type="button" class="filter-pill ' + (uiState.fcStatusFilter === 'all' ? 'is-active' : '') + '" data-action="fc-status-filter" data-status="all">Tất cả (' + pool.length + ')</button>' +
            '<button type="button" class="filter-pill ' + (uiState.fcStatusFilter === 'unlearned' ? 'is-active' : '') + '" data-action="fc-status-filter" data-status="unlearned">Chưa học (' + countUnlearned + ')</button>' +
            '<button type="button" class="filter-pill ' + (uiState.fcStatusFilter === 'review' ? 'is-active' : '') + '" data-action="fc-status-filter" data-status="review">Cần ôn lại (' + countReview + ')</button>' +
            '<button type="button" class="filter-pill ' + (uiState.fcStatusFilter === 'mastered' ? 'is-active' : '') + '" data-action="fc-status-filter" data-status="mastered">Đã thuộc (' + countMastered + ')</button>' +
          '</div>' +
          '<button type="button" class="btn ' + (uiState.fcShuffle ? 'btn-primary' : 'btn-secondary') + ' btn-sm" data-action="fc-toggle-shuffle">' +
            getIconSvg('shuffle') + '<span>' + (uiState.fcShuffle ? 'Đang trộn ngẫu nhiên' : 'Trộn thẻ (Shuffle)') + '</span>' +
          '</button>' +
        '</div>' +
      '</section>';

    if (uiState.fcDeckIds.length === 0) {
      return (
        renderActiveExamBannerHtml() +
        toolbarHtml +
        '<div class="card empty-state-card">' +
          '<div class="empty-state-icon">' + getIconSvg('cards') + '</div>' +
          '<h3 style="margin:0 0 8px;color:var(--text-primary);">Không có thẻ nào trong nhóm lọc này</h3>' +
          '<p style="margin:0 0 16px;">Bạn có thể chuyển sang trạng thái "Tất cả" hoặc chọn phân môn khác để tiếp tục ôn tập.</p>' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="fc-reset-filters">Xem tất cả Flashcards</button>' +
        '</div>'
      );
    }

    if (uiState.fcIndex >= uiState.fcDeckIds.length) uiState.fcIndex = 0;
    var currentFcId = uiState.fcDeckIds[uiState.fcIndex];
    var card = catalog.flashcardsById[currentFcId];
    var fcRec = store.flashcards[card.id];
    var st = fcRec ? fcRec.status : 0;

    var statusBadgeHtml = '<span class="badge badge-neutral">Chưa học</span>';
    if (st === 1) statusBadgeHtml = '<span class="badge badge-danger">Chưa thuộc / Ôn lại</span>';
    else if (st === 2) statusBadgeHtml = '<span class="badge badge-warning">Nhớ mang máng</span>';
    else if (st === 3) statusBadgeHtml = '<span class="badge badge-success">✓ Đã thuộc</span>';

    var progressPct = pct(uiState.fcIndex + 1, uiState.fcDeckIds.length);

    var stageHtml =
      '<section class="fc-stage-wrap" aria-label="Thẻ ghi nhớ hiện tại">' +
        '<div class="fc-progress-header">' +
          '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<span class="badge" style="background:' + hexToRgba(card.moduleColor, 0.15) + ';color:' + escapeHtml(card.moduleColor) + ';">' + escapeHtml(card.moduleShortName) + '</span>' +
            '<span class="badge badge-neutral">' + escapeHtml(card.lessonTitle) + '</span>' +
            '<span class="badge badge-primary">' + escapeHtml(card.tag) + '</span>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            statusBadgeHtml +
            '<strong style="font-family:var(--font-mono);font-size:0.9rem;">Thẻ ' + (uiState.fcIndex + 1) + ' / ' + uiState.fcDeckIds.length + '</strong>' +
          '</div>' +
        '</div>' +

        '<div class="progress-track"><div class="progress-fill" style="width:' + progressPct + '%;"></div></div>' +

        '<div class="fc-scene">' +
          '<div class="fc-card ' + (uiState.fcFlipped ? 'is-flipped' : '') + '" id="active-flashcard" data-action="fc-flip" tabindex="0" role="button" aria-label="Thẻ Flashcard. Nhấn để lật thẻ.">' +
            '<div class="fc-face fc-front">' +
              '<div class="fc-face-meta">' +
                '<span class="fc-side-label">Mặt trước — Câu hỏi / Khái niệm</span>' +
                '<span class="badge badge-neutral">' + escapeHtml(card.id) + '</span>' +
              '</div>' +
              '<div class="fc-body-text">' + escapeHtml(card.front) + '</div>' +
              '<div class="fc-face-footer">' +
                '<span>Nhấn vào thẻ hoặc phím <kbd>Space</kbd> để lật xem đáp án</span>' +
                '<span>Lật thẻ ↻</span>' +
              '</div>' +
            '</div>' +

            '<div class="fc-face fc-back">' +
              '<div class="fc-face-meta">' +
                '<span class="fc-side-label" style="color:var(--primary);">Mặt sau — Đáp án chuẩn bài giảng</span>' +
                '<button type="button" class="btn btn-subtle btn-sm" data-action="open-lesson" data-lesson-id="' + escapeHtml(card.lessonId) + '">Mở đề cương bài này ↗</button>' +
              '</div>' +
              '<div class="fc-body-text">' + escapeHtml(card.back) + '</div>' +
              '<div class="fc-face-footer">' +
                '<span>Đánh giá mức độ nhớ bên dưới (<kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd>)</span>' +
                '<span>Lật lại ↺</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="card fc-controls-panel">' +
          '<div class="fc-srs-buttons">' +
            '<button type="button" class="srs-btn srs-again" data-action="fc-rate" data-rating="1">' +
              '<span><kbd>1</kbd> Chưa thuộc / Ôn lại</span>' +
              '<span class="srs-btn-sub">Đưa vào nhóm Cần ôn lại</span>' +
            '</button>' +
            '<button type="button" class="srs-btn srs-hard" data-action="fc-rate" data-rating="2">' +
              '<span><kbd>2</kbd> Nhớ mang máng</span>' +
              '<span class="srs-btn-sub">Cần củng cố thêm</span>' +
            '</button>' +
            '<button type="button" class="srs-btn srs-good" data-action="fc-rate" data-rating="3">' +
              '<span><kbd>3</kbd> Đã thuộc vững</span>' +
              '<span class="srs-btn-sub">Đánh dấu hoàn thành thẻ</span>' +
            '</button>' +
          '</div>' +

          '<div class="fc-nav-row">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-action="fc-prev"' + (uiState.fcIndex === 0 ? ' disabled' : '') + '>← Thẻ trước</button>' +
            '<button type="button" class="btn btn-subtle btn-sm" data-action="fc-flip">Lật thẻ (Space / Enter)</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-action="fc-next"' + (uiState.fcIndex >= uiState.fcDeckIds.length - 1 ? ' disabled' : '') + '>Thẻ tiếp theo →</button>' +
          '</div>' +

          '<div class="shortcut-hint-bar">' +
            '<span><kbd>Space</kbd> / <kbd>Enter</kbd> Lật thẻ</span>' +
            '<span><kbd>1</kbd> Chưa thuộc</span>' +
            '<span><kbd>2</kbd> Nhớ mang máng</span>' +
            '<span><kbd>3</kbd> Đã thuộc</span>' +
            '<span><kbd>←</kbd> <kbd>→</kbd> Chuyển thẻ</span>' +
          '</div>' +
        '</div>' +
      '</section>';

    return renderActiveExamBannerHtml() + toolbarHtml + stageHtml;
  }

  /* ------------------------------------------------------------------------
     13. View 4: Luyện tập Trắc nghiệm (Practice Quiz — Instant Feedback)
     ------------------------------------------------------------------------ */
  function getMatchingPracticeQuestions(cfg) {
    return catalog.allQuestions.filter(function (q) {
      if (cfg.moduleId !== 'all' && q.moduleId !== cfg.moduleId) return false;
      if (cfg.lessonId !== 'all' && q.lessonId !== cfg.lessonId) return false;
      if (cfg.qType !== 'all' && q.type !== cfg.qType) return false;
      if (cfg.difficulty !== 'all' && q.difficulty !== cfg.difficulty) return false;
      return true;
    });
  }

  function startPracticeSessionFromQuestions(questionsList, title, shuffleQ, shuffleOpt) {
    if (!questionsList || questionsList.length === 0) {
      showToast('Không có câu hỏi phù hợp để bắt đầu.', 'warning');
      return;
    }
    var ordered = shuffleQ ? fisherYatesShuffle(questionsList) : questionsList.slice();
    var items = ordered.map(function (q) { return buildQuizItem(q, shuffleOpt); });

    uiState.practiceSession = {
      title: title || 'Phiên luyện tập trắc nghiệm',
      items: items,
      currentIndex: 0
    };
    uiState.practiceMode = 'session';
    uiState.currentView = 'practice';
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startConfiguredPracticeSession() {
    var cfg = uiState.practiceConfig;
    var pool = getMatchingPracticeQuestions(cfg);
    if (pool.length === 0) {
      showToast('Không tìm thấy câu hỏi khớp bộ lọc đã chọn.', 'warning');
      return;
    }
    var ordered = cfg.shuffleQuestions ? fisherYatesShuffle(pool) : pool.slice();
    if (cfg.count !== 'all') {
      var lim = parseInt(cfg.count, 10);
      if (!isNaN(lim) && lim > 0) ordered = ordered.slice(0, lim);
    }

    var titleParts = ['Luyện tập'];
    if (cfg.lessonId !== 'all' && catalog.lessonsById[cfg.lessonId]) {
      titleParts.push(catalog.lessonsById[cfg.lessonId].title);
    } else if (cfg.moduleId !== 'all') {
      var m = catalog.modules.find(function (x) { return x.id === cfg.moduleId; });
      if (m) titleParts.push(m.name);
    } else {
      titleParts.push('Tổng hợp YCS4');
    }

    var items = ordered.map(function (q) { return buildQuizItem(q, cfg.shuffleOptions); });
    uiState.practiceSession = {
      title: titleParts.join(' · '),
      items: items,
      currentIndex: 0
    };
    uiState.practiceMode = 'session';
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function formatDifficultyBadge(diff) {
    if (diff === 'easy') return '<span class="badge badge-success">Dễ</span>';
    if (diff === 'hard') return '<span class="badge badge-danger">Khó</span>';
    return '<span class="badge badge-neutral">Trung bình</span>';
  }

  function renderPracticeView() {
    if (catalog.allQuestions.length === 0) {
      return renderActiveExamBannerHtml() +
        '<div class="card empty-state-card"><h3>Chưa có ngân hàng câu hỏi trắc nghiệm</h3><p>Dữ liệu câu hỏi sẽ hiển thị khi các tệp <code>data/*.js</code> sẵn sàng.</p></div>';
    }

    if (uiState.practiceMode === 'config' || !uiState.practiceSession) {
      var cfg = uiState.practiceConfig;
      var availLessons = catalog.allLessons.filter(function (l) {
        return cfg.moduleId === 'all' || l.moduleId === cfg.moduleId;
      });
      if (cfg.lessonId !== 'all' && !availLessons.some(function (l) { return l.id === cfg.lessonId; })) {
        cfg.lessonId = 'all';
      }
      var matching = getMatchingPracticeQuestions(cfg);

      return (
        renderActiveExamBannerHtml() +
        '<section class="card config-card">' +
          '<div class="section-header-row">' +
            '<h1 class="section-title" style="font-size:1.3rem;">' + getIconSvg('check-square') + '<span>Cấu hình Phiên Luyện tập Trắc nghiệm (Phản hồi tức thì)</span></h1>' +
            '<span class="badge badge-primary">' + matching.length + ' câu phù hợp</span>' +
          '</div>' +
          '<p style="margin:0;color:var(--text-secondary);font-size:0.92rem;">Chọn phân môn, bài học và dạng câu hỏi để luyện tập. Đáp án và giải thích chi tiết sẽ hiển thị ngay sau mỗi câu; câu trả lời sai được tự động lưu vào <strong>Ngân hàng câu sai</strong>.</p>' +

          '<div class="config-grid">' +
            '<div>' +
              '<label class="form-label" for="prac-mod-select">Phân môn</label>' +
              '<select id="prac-mod-select" class="form-select">' +
                '<option value="all"' + (cfg.moduleId === 'all' ? ' selected' : '') + '>Tất cả 4 phân môn (' + catalog.allQuestions.length + ' câu)</option>' +
                catalog.modules.map(function (m) {
                  return '<option value="' + escapeHtml(m.id) + '"' + (cfg.moduleId === m.id ? ' selected' : '') + '>' + escapeHtml(m.name) + ' (' + m.questionCount + ' câu)</option>';
                }).join('') +
              '</select>' +
            '</div>' +

            '<div>' +
              '<label class="form-label" for="prac-les-select">Bài học cụ thể</label>' +
              '<select id="prac-les-select" class="form-select">' +
                '<option value="all"' + (cfg.lessonId === 'all' ? ' selected' : '') + '>Tất cả bài học</option>' +
                availLessons.map(function (l) {
                  return '<option value="' + escapeHtml(l.id) + '"' + (cfg.lessonId === l.id ? ' selected' : '') + '>[' + escapeHtml(l.moduleShortName) + '] ' + escapeHtml(l.title) + ' (' + l.questions.length + ')</option>';
                }).join('') +
              '</select>' +
            '</div>' +

            '<div>' +
              '<label class="form-label" for="prac-type-select">Loại câu hỏi</label>' +
              '<select id="prac-type-select" class="form-select">' +
                '<option value="all"' + (cfg.qType === 'all' ? ' selected' : '') + '>Tất cả (Lý thuyết &amp; Ca lâm sàng)</option>' +
                '<option value="concept"' + (cfg.qType === 'concept' ? ' selected' : '') + '>Lý thuyết / Cơ chế</option>' +
                '<option value="clinical"' + (cfg.qType === 'clinical' ? ' selected' : '') + '>Ca lâm sàng / Xét nghiệm / Kê đơn</option>' +
              '</select>' +
            '</div>' +

            '<div>' +
              '<label class="form-label" for="prac-diff-select">Độ khó</label>' +
              '<select id="prac-diff-select" class="form-select">' +
                '<option value="all"' + (cfg.difficulty === 'all' ? ' selected' : '') + '>Mọi mức độ khó</option>' +
                '<option value="easy"' + (cfg.difficulty === 'easy' ? ' selected' : '') + '>Dễ</option>' +
                '<option value="medium"' + (cfg.difficulty === 'medium' ? ' selected' : '') + '>Trung bình</option>' +
                '<option value="hard"' + (cfg.difficulty === 'hard' ? ' selected' : '') + '>Khó</option>' +
              '</select>' +
            '</div>' +

            '<div>' +
              '<label class="form-label" for="prac-count-select">Số lượng câu hỏi</label>' +
              '<select id="prac-count-select" class="form-select">' +
                '<option value="10"' + (cfg.count === '10' ? ' selected' : '') + '>10 câu</option>' +
                '<option value="20"' + (cfg.count === '20' ? ' selected' : '') + '>20 câu</option>' +
                '<option value="40"' + (cfg.count === '40' ? ' selected' : '') + '>40 câu</option>' +
                '<option value="all"' + (cfg.count === 'all' ? ' selected' : '') + '>Tất cả (' + matching.length + ' câu)</option>' +
              '</select>' +
            '</div>' +
          '</div>' +

          '<div class="checkbox-row">' +
            '<label class="checkbox-label">' +
              '<input type="checkbox" id="prac-shuffle-q"' + (cfg.shuffleQuestions ? ' checked' : '') + ' />' +
              '<span>Đảo ngẫu nhiên thứ tự câu hỏi</span>' +
            '</label>' +
            '<label class="checkbox-label">' +
              '<input type="checkbox" id="prac-shuffle-opt"' + (cfg.shuffleOptions ? ' checked' : '') + ' />' +
              '<span>Đảo thứ tự đáp án A/B/C/D (tự động ánh xạ lại đáp án đúng)</span>' +
            '</label>' +
          '</div>' +

          '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
            '<span style="font-size:0.86rem;color:var(--text-muted);">Phím tắt trong khi làm: <kbd>1-4</kbd> hoặc <kbd>A-D</kbd> chọn đáp án · <kbd>S</kbd> gắn sao ★ · <kbd>←/→</kbd> chuyển câu</span>' +
            '<button type="button" class="btn btn-primary btn-lg" id="start-practice-btn" data-action="start-practice"' + (matching.length === 0 ? ' disabled' : '') + '>Bắt đầu luyện tập (' + (cfg.count === 'all' ? matching.length : Math.min(parseInt(cfg.count, 10) || 20, matching.length)) + ' câu) →</button>' +
          '</div>' +
        '</section>'
      );
    }

    var sess = uiState.practiceSession;
    var answeredCount = 0;
    var rightCount = 0;
    var wrongItems = [];
    sess.items.forEach(function (it) {
      if (it.chosenIndex !== null) {
        answeredCount++;
        if (it.chosenIndex === it.answerIndex) rightCount++;
        else wrongItems.push(it);
      }
    });

    if (uiState.practiceMode === 'summary') {
      var acc = pct(rightCount, answeredCount || sess.items.length);
      return (
        renderActiveExamBannerHtml() +
        '<section class="card config-card" style="text-align:center;">' +
          '<span class="badge badge-primary" style="margin-bottom:10px;">Hoàn thành phiên luyện tập</span>' +
          '<h2 style="margin:0 0 8px;font-size:1.5rem;">' + escapeHtml(sess.title) + '</h2>' +
          '<p style="font-size:1.05rem;color:var(--text-secondary);margin:0 0 20px;">Đúng <strong>' + rightCount + ' / ' + sess.items.length + '</strong> câu (' + acc + '% chính xác) · Đã trả lời ' + answeredCount + '/' + sess.items.length + ' câu</p>' +
          '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-secondary" data-action="practice-back-to-session">Xem lại các câu trong phiên</button>' +
            (wrongItems.length > 0
              ? '<button type="button" class="btn btn-danger-soft" data-action="practice-retry-wrong">Luyện lại ' + wrongItems.length + ' câu vừa sai</button>'
              : '') +
            '<button type="button" class="btn btn-primary" data-action="practice-new-config">Tạo phiên luyện mới</button>' +
          '</div>' +
        '</section>'
      );
    }

    var idx = sess.currentIndex;
    var item = sess.items[idx];
    var isAnswered = item.chosenIndex !== null;
    var isRight = isAnswered && item.chosenIndex === item.answerIndex;
    var isBookmarked = Boolean(store.bookmarks[item.questionId]);
    var isInMistakeBank = Boolean(store.mistakes[item.questionId]);
    var letters = ['A', 'B', 'C', 'D'];

    var optionsHtml = item.options.map(function (optText, oIdx) {
      var cls = 'option-btn';
      var statusTag = '';
      if (isAnswered) {
        cls += ' is-locked';
        if (oIdx === item.answerIndex) {
          cls += ' is-correct';
          statusTag = '<span class="option-status-tag badge-success">✓ Đáp án đúng</span>';
        } else if (oIdx === item.chosenIndex) {
          cls += ' is-wrong';
          statusTag = '<span class="option-status-tag badge-danger">✗ Bạn chọn</span>';
        } else {
          cls += ' is-dimmed';
        }
      }

      return (
        '<button type="button" class="' + cls + '" data-action="practice-pick-option" data-opt-index="' + oIdx + '"' + (isAnswered ? ' disabled' : '') + '>' +
          '<span class="option-letter">' + letters[oIdx] + '</span>' +
          '<span class="option-content">' + escapeHtml(optText) + '</span>' +
          statusTag +
        '</button>'
      );
    }).join('');

    var explanationHtml = '';
    if (isAnswered) {
      explanationHtml =
        '<div class="explanation-box ' + (isRight ? 'is-correct-fb' : 'is-wrong-fb') + '">' +
          '<div class="explanation-title">' +
            '<span style="color:' + (isRight ? 'var(--success)' : 'var(--danger)') + ';">' +
              (isRight ? '✓ Chính xác! Đáp án đúng là ' + letters[item.answerIndex] : '✗ Chưa chính xác — Đáp án đúng là ' + letters[item.answerIndex]) +
            '</span>' +
            (!isRight
              ? '<span class="badge badge-danger">Đã thêm vào Ngân hàng câu sai</span>'
              : (isInMistakeBank
                  ? '<button type="button" class="btn btn-success-soft btn-sm" data-action="graduate-mistake" data-qid="' + escapeHtml(item.questionId) + '">✓ Đã thuộc — Xóa khỏi Ngân hàng câu sai</button>'
                  : '')) +
          '</div>' +
          '<p class="explanation-text">' + escapeHtml(item.explanation || 'Đối chiếu nội dung trong đề cương bài giảng gốc.') + '</p>' +
          '<div class="explanation-footer">' +
            '<span style="font-size:0.8rem;color:var(--text-muted);">Nguồn: ' + escapeHtml(item.moduleName) + ' › ' + escapeHtml(item.lessonTitle) + '</span>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-action="open-lesson" data-lesson-id="' + escapeHtml(item.lessonId) + '">' + getIconSvg('book') + '<span>Xem bài giảng trong Đề cương</span></button>' +
          '</div>' +
        '</div>';
    }

    var paletteHtml = sess.items.map(function (it, pIdx) {
      var c = 'qnav-cell';
      if (pIdx === idx) c += ' is-current';
      if (it.chosenIndex !== null) {
        c += it.chosenIndex === it.answerIndex ? ' is-right' : ' is-wrong';
      }
      return '<button type="button" class="' + c + '" style="width:34px;height:32px;" data-action="practice-jump" data-qindex="' + pIdx + '">' + (pIdx + 1) + '</button>';
    }).join('');

    return (
      renderActiveExamBannerHtml() +
      '<div class="practice-workspace">' +
        '<div class="card quiz-topbar">' +
          '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
            '<strong>' + escapeHtml(sess.title) + '</strong>' +
            '<span class="badge badge-primary">Câu ' + (idx + 1) + ' / ' + sess.items.length + '</span>' +
            '<span class="badge badge-success">Đúng: ' + rightCount + '</span>' +
            '<span class="badge badge-danger">Sai: ' + (answeredCount - rightCount) + '</span>' +
          '</div>' +
          '<div style="display:flex;gap:8px;">' +
            '<button type="button" class="btn btn-subtle btn-sm" data-action="practice-show-summary">Tổng kết phiên</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-action="practice-new-config">Đổi cấu hình</button>' +
          '</div>' +
        '</div>' +

        '<article class="card question-card">' +
          '<div class="question-meta-bar">' +
            '<div class="question-badges">' +
              '<span class="badge" style="background:' + hexToRgba(item.moduleColor, 0.15) + ';color:' + escapeHtml(item.moduleColor) + ';">' + escapeHtml(item.moduleShortName) + '</span>' +
              '<button type="button" class="badge badge-neutral" style="border:none;cursor:pointer;" data-action="open-lesson" data-lesson-id="' + escapeHtml(item.lessonId) + '" title="Mở bài giảng">' + escapeHtml(item.lessonTitle) + ' ↗</button>' +
              '<span class="badge ' + (item.type === 'clinical' ? 'badge-purple' : 'badge-primary') + '">' + (item.type === 'clinical' ? 'Ca lâm sàng' : 'Lý thuyết') + '</span>' +
              formatDifficultyBadge(item.difficulty) +
            '</div>' +
            '<div class="question-tools">' +
              '<button type="button" class="star-btn ' + (isBookmarked ? 'is-active' : '') + '" data-action="toggle-bookmark" data-qid="' + escapeHtml(item.questionId) + '">' +
                '<span>' + (isBookmarked ? '★ Đã lưu' : '☆ Gắn sao') + '</span>' +
              '</button>' +
            '</div>' +
          '</div>' +

          '<h2 class="question-stem">Câu ' + (idx + 1) + ': ' + escapeHtml(item.stem) + '</h2>' +
          '<div class="options-list">' + optionsHtml + '</div>' +
          explanationHtml +

          '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:20px;padding-top:16px;border-top:1px solid var(--border-subtle);">' +
            '<button type="button" class="btn btn-secondary" data-action="practice-prev"' + (idx === 0 ? ' disabled' : '') + '>← Câu trước</button>' +
            (idx < sess.items.length - 1
              ? '<button type="button" class="btn btn-primary" data-action="practice-next">Câu tiếp theo →</button>'
              : '<button type="button" class="btn btn-success" data-action="practice-show-summary">Hoàn thành &amp; Xem tổng kết →</button>') +
          '</div>' +
        '</article>' +

        '<div class="card practice-palette-strip" aria-label="Danh sách câu hỏi trong phiên">' +
          paletteHtml +
        '</div>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------------
     14. View 5: Thi thử Kết thúc Học phần (Timed Mock Exam Simulator)
     ------------------------------------------------------------------------ */
  function stopExamTimer() {
    if (uiState.examSession && uiState.examSession.timerId) {
      clearInterval(uiState.examSession.timerId);
      uiState.examSession.timerId = null;
    }
  }

  function startMockExam(presetId) {
    if (catalog.allQuestions.length === 0) {
      showToast('Chưa có câu hỏi để tạo đề thi thử.', 'warning');
      return;
    }

    stopExamTimer();

    var targetCount = 60;
    var timeLimitSec = 45 * 60;
    var title = 'Đề chuẩn YCS4 (60 câu — 45 phút)';
    var modFilter = 'all';

    if (presetId === 'deep100') {
      targetCount = 100;
      timeLimitSec = 75 * 60;
      title = 'Đề tổng hợp chuyên sâu YCS4 (100 câu — 75 phút)';
    } else if (presetId === 'module30') {
      targetCount = 30;
      timeLimitSec = 25 * 60;
      modFilter = uiState.examModuleChoice || (catalog.modules[0] && catalog.modules[0].id) || 'slb';
      var chosenMod = catalog.modules.find(function (m) { return m.id === modFilter; });
      title = 'Đề kiểm tra ' + (chosenMod ? chosenMod.name : modFilter.toUpperCase()) + ' (30 câu — 25 phút)';
    }

    var items = buildStratifiedExam(catalog, {
      targetCount: targetCount,
      moduleId: modFilter,
      shuffleOptions: uiState.examShuffleOptions,
      shuffleQuestions: true
    });

    if (items.length === 0) {
      showToast('Phân môn đã chọn chưa có câu hỏi.', 'warning');
      return;
    }

    var now = Date.now();
    uiState.examSession = {
      id: 'exam-' + now,
      presetId: presetId,
      title: title,
      items: items,
      currentIndex: 0,
      startTimeMs: now,
      endTimeMs: now + timeLimitSec * 1000,
      timeLimitSec: timeLimitSec,
      timerId: null,
      report: null,
      reviewFilter: 'all'
    };
    uiState.examMode = 'running';
    uiState.currentView = 'exam';

    uiState.examSession.timerId = setInterval(function () {
      tickExamTimer();
    }, 500);

    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function tickExamTimer() {
    if (uiState.examMode !== 'running' || !uiState.examSession) {
      stopExamTimer();
      return;
    }
    var remMs = uiState.examSession.endTimeMs - Date.now();
    if (remMs <= 0) {
      finalizeMockExam(true);
      return;
    }

    if (typeof document !== 'undefined') {
      var remSec = Math.ceil(remMs / 1000);
      var formatted = formatDuration(remSec);
      var timerEl = document.getElementById('exam-countdown-value');
      var timerBox = document.getElementById('exam-timer-box');
      if (timerEl) timerEl.textContent = formatted;
      if (timerBox) {
        timerBox.classList.toggle('is-critical', remSec <= 60);
        timerBox.classList.toggle('is-warning', remSec > 60 && remSec <= 300);
      }
      var bgTimer = document.getElementById('bg-exam-timer');
      if (bgTimer) bgTimer.textContent = formatted;
    }
  }

  function requestSubmitMockExam() {
    if (uiState.examMode !== 'running' || !uiState.examSession) return;
    var items = uiState.examSession.items;
    var unanswered = items.filter(function (it) { return it.chosenIndex === null; }).length;
    var flagged = items.filter(function (it) { return it.flagged; }).length;

    if (unanswered > 0) {
      openConfirmDialog({
        title: 'Xác nhận nộp bài thi sớm?',
        message: 'Bạn đã làm ' + (items.length - unanswered) + '/' + items.length + ' câu (còn ' + unanswered + ' câu chưa chọn đáp án' + (flagged > 0 ? ' và ' + flagged + ' câu đang đặt cờ xem lại' : '') + '). Bạn có chắc chắn muốn nộp bài ngay?',
        okLabel: 'Xác nhận nộp bài',
        cancelLabel: 'Tiếp tục làm bài',
        onConfirm: function () {
          finalizeMockExam(false);
        }
      });
    } else {
      finalizeMockExam(false);
    }
  }

  function finalizeMockExam(isAutoSubmit) {
    if (!uiState.examSession || uiState.examMode !== 'running') return;
    stopExamTimer();

    var sess = uiState.examSession;
    var durationSec = Math.min(sess.timeLimitSec, Math.max(1, Math.round((Date.now() - sess.startTimeMs) / 1000)));
    var total = sess.items.length;
    var correct = 0;
    var answered = 0;
    var wrong = 0;

    var modStatsMap = Object.create(null);
    var lesStatsMap = Object.create(null);

    sess.items.forEach(function (it) {
      if (!modStatsMap[it.moduleId]) {
        modStatsMap[it.moduleId] = {
          moduleId: it.moduleId,
          moduleName: it.moduleName,
          shortName: it.moduleShortName,
          color: it.moduleColor,
          correct: 0,
          total: 0
        };
      }
      if (!lesStatsMap[it.lessonId]) {
        lesStatsMap[it.lessonId] = {
          lessonId: it.lessonId,
          lessonTitle: it.lessonTitle,
          moduleShortName: it.moduleShortName,
          moduleColor: it.moduleColor,
          correct: 0,
          total: 0
        };
      }

      modStatsMap[it.moduleId].total += 1;
      lesStatsMap[it.lessonId].total += 1;

      if (it.chosenIndex !== null) {
        answered++;
        var isRight = it.chosenIndex === it.answerIndex;
        if (isRight) {
          correct++;
          modStatsMap[it.moduleId].correct += 1;
          lesStatsMap[it.lessonId].correct += 1;
        } else {
          wrong++;
        }
        // Persist stats & add answered-wrong items to Mistake Bank
        recordQuestionAttempt(it.questionId, isRight);
      }
    });

    var score10 = Number(((correct / total) * 10).toFixed(2));
    var moduleBreakdown = CANONICAL_ORDER
      .filter(function (id) { return Boolean(modStatsMap[id]); })
      .map(function (id) { return modStatsMap[id]; });
    Object.keys(modStatsMap).forEach(function (id) {
      if (CANONICAL_ORDER.indexOf(id) === -1) moduleBreakdown.push(modStatsMap[id]);
    });

    var lessonBreakdown = Object.keys(lesStatsMap).map(function (id) {
      var l = lesStatsMap[id];
      l.pct = pct(l.correct, l.total);
      return l;
    });
    lessonBreakdown.sort(function (a, b) {
      if (a.pct !== b.pct) return a.pct - b.pct;
      return b.total - a.total;
    });

    sess.report = {
      submittedAt: new Date().toISOString(),
      durationSec: durationSec,
      total: total,
      correct: correct,
      wrong: wrong,
      unanswered: total - answered,
      flagged: sess.items.filter(function (i) { return i.flagged; }).length,
      score10: score10,
      accuracyPct: pct(correct, total),
      moduleBreakdown: moduleBreakdown,
      lessonBreakdown: lessonBreakdown
    };

    store.examHistory.unshift({
      id: sess.id,
      presetId: sess.presetId,
      title: sess.title,
      submittedAt: sess.report.submittedAt,
      durationSec: durationSec,
      timeLimitSec: sess.timeLimitSec,
      total: total,
      correct: correct,
      answered: answered,
      score10: score10,
      moduleBreakdown: moduleBreakdown.map(function (m) {
        return { moduleId: m.moduleId, shortName: m.shortName, correct: m.correct, total: m.total };
      })
    });
    if (store.examHistory.length > 25) store.examHistory.length = 25;
    saveStore(store);

    uiState.examMode = 'report';
    uiState.currentView = 'exam';
    if (isAutoSubmit) {
      showToast('Đã hết thời gian làm bài! Hệ thống tự động nộp bài.', 'warning');
    } else {
      showToast('Đã nộp bài thành công! Điểm số: ' + score10.toFixed(2) + '/10', 'success');
    }
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function getGradeClassification(score10) {
    if (score10 >= 8.5) return { label: 'Xuất sắc (A)', cls: 'badge-success' };
    if (score10 >= 7.0) return { label: 'Giỏi / Khá giỏi (B)', cls: 'badge-primary' };
    if (score10 >= 5.5) return { label: 'Đạt trung bình khá (C)', cls: 'badge-warning' };
    if (score10 >= 4.0) return { label: 'Đạt tối thiểu (D)', cls: 'badge-warning' };
    return { label: 'Chưa đạt — Cần ôn tập kỹ (F)', cls: 'badge-danger' };
  }

  function renderExamView() {
    if (catalog.allQuestions.length === 0) {
      return '<div class="card empty-state-card"><h3>Chưa có ngân hàng đề thi thử</h3><p>Vui lòng chờ nạp đủ dữ liệu câu hỏi của 4 phân môn.</p></div>';
    }

    // Mode 1: Exam Preset Lobby
    if (uiState.examMode === 'lobby' || !uiState.examSession) {
      return (
        '<section>' +
          '<div class="section-header-row">' +
            '<h1 class="section-title" style="font-size:1.35rem;">' + getIconSvg('timer') + '<span>Phòng Thi thử Kết thúc Học phần YCS4</span></h1>' +
            '<span class="badge badge-primary">Ngân hàng ' + catalog.allQuestions.length + ' câu hỏi chuẩn hóa</span>' +
          '</div>' +
          '<p style="margin:0 0 20px;color:var(--text-secondary);font-size:0.93rem;">Mô phỏng kỳ thi thật trên máy: đồng hồ đếm ngược, bảng điều hướng câu hỏi, đặt cờ xem lại (⚑), không lộ đáp án cho đến khi nhấn <strong>Nộp bài</strong> và phân tích điểm chi tiết theo thang 10.</p>' +

          '<div class="presets-grid">' +
            '<article class="card preset-card is-featured">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;">' +
                '<span class="badge badge-primary">Khuyên dùng · Chuẩn thi</span>' +
                '<span style="font-family:var(--font-mono);font-weight:800;font-size:0.85rem;color:var(--primary);">45 PHÚT</span>' +
              '</div>' +
              '<h2 class="preset-title">Đề chuẩn YCS4 (60 câu)</h2>' +
              '<div class="preset-specs">' +
                '<span class="badge badge-neutral">60 câu trắc nghiệm</span>' +
                '<span class="badge badge-neutral">~15 câu / phân môn</span>' +
              '</div>' +
              '<p class="preset-desc">Rút ngẫu nhiên phân tầng cân bằng trên cả 4 phân môn (SLB, HSLS, Dược lý, Bệnh học &amp; GPB), phủ đều tất cả các bài giảng.</p>' +
              '<button type="button" class="btn btn-primary" data-action="start-exam" data-preset="standard60">Bắt đầu thi Đề chuẩn (60 câu)</button>' +
            '</article>' +

            '<article class="card preset-card">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;">' +
                '<span class="badge badge-purple">Tổng duyệt toàn diện</span>' +
                '<span style="font-family:var(--font-mono);font-weight:800;font-size:0.85rem;color:var(--purple);">75 PHÚT</span>' +
              '</div>' +
              '<h2 class="preset-title">Đề tổng hợp chuyên sâu (100 câu)</h2>' +
              '<div class="preset-specs">' +
                '<span class="badge badge-neutral">100 câu trắc nghiệm</span>' +
                '<span class="badge badge-neutral">~25 câu / phân môn</span>' +
              '</div>' +
              '<p class="preset-desc">Đề rà soát diện rộng cường độ cao giúp kiểm tra độ bền kiến thức và phát hiện mọi lỗ hổng trước ngày thi chính thức.</p>' +
              '<button type="button" class="btn btn-secondary" data-action="start-exam" data-preset="deep100">Bắt đầu Đề chuyên sâu (100 câu)</button>' +
            '</article>' +

            '<article class="card preset-card">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;">' +
                '<span class="badge badge-success">Ôn theo khối</span>' +
                '<span style="font-family:var(--font-mono);font-weight:800;font-size:0.85rem;color:var(--success);">25 PHÚT</span>' +
              '</div>' +
              '<h2 class="preset-title">Đề kiểm tra theo phân môn (30 câu)</h2>' +
              '<div>' +
                '<label class="form-label" for="exam-mod-select">Chọn phân môn muốn kiểm tra</label>' +
                '<select id="exam-mod-select" class="form-select">' +
                  catalog.modules.map(function (m) {
                    return '<option value="' + escapeHtml(m.id) + '"' + (uiState.examModuleChoice === m.id ? ' selected' : '') + '>' + escapeHtml(m.name) + ' (' + m.questionCount + ' câu)</option>';
                  }).join('') +
                '</select>' +
              '</div>' +
              '<p class="preset-desc">Tập trung đánh giá sâu 1 phân môn cụ thể, phân bổ đều câu hỏi qua toàn bộ bài giảng trong phân môn đó.</p>' +
              '<button type="button" class="btn btn-secondary" data-action="start-exam" data-preset="module30">Bắt đầu Đề phân môn (30 câu)</button>' +
            '</article>' +
          '</div>' +

          '<div class="card" style="padding:16px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
            '<label class="checkbox-label">' +
              '<input type="checkbox" id="exam-shuffle-opt"' + (uiState.examShuffleOptions ? ' checked' : '') + ' />' +
              '<span>Đảo thứ tự các phương án A/B/C/D trong đề thi</span>' +
            '</label>' +
            '<span style="font-size:0.83rem;color:var(--text-muted);">Phím tắt phòng thi: <kbd>1-4</kbd> / <kbd>A-D</kbd> chọn đáp án · <kbd>F</kbd> đặt cờ xem lại ⚑ · <kbd>←/→</kbd> chuyển câu</span>' +
          '</div>' +
        '</section>'
      );
    }

    var sess = uiState.examSession;

    // Mode 2: Running Timed Exam
    if (uiState.examMode === 'running') {
      var idx = sess.currentIndex;
      var item = sess.items[idx];
      var answeredCount = sess.items.filter(function (i) { return i.chosenIndex !== null; }).length;
      var flaggedCount = sess.items.filter(function (i) { return i.flagged; }).length;
      var remSec = Math.max(0, Math.ceil((sess.endTimeMs - Date.now()) / 1000));
      var timerCls = 'timer-box' + (remSec <= 60 ? ' is-critical' : (remSec <= 300 ? ' is-warning' : ''));
      var letters = ['A', 'B', 'C', 'D'];
      var isBookmarked = Boolean(store.bookmarks[item.questionId]);

      var optionsHtml = item.options.map(function (optText, oIdx) {
        var selected = item.chosenIndex === oIdx;
        return (
          '<button type="button" class="option-btn ' + (selected ? 'is-selected' : '') + '" data-action="exam-pick-option" data-opt-index="' + oIdx + '">' +
            '<span class="option-letter">' + letters[oIdx] + '</span>' +
            '<span class="option-content">' + escapeHtml(optText) + '</span>' +
          '</button>'
        );
      }).join('');

      var navCellsHtml = sess.items.map(function (it, qIdx) {
        var cls = 'qnav-cell';
        if (it.chosenIndex !== null) cls += ' is-answered';
        if (it.flagged) cls += ' is-flagged';
        if (qIdx === idx) cls += ' is-current';
        return '<button type="button" class="' + cls + '" data-action="exam-jump" data-qindex="' + qIdx + '" aria-label="Câu ' + (qIdx + 1) + '">' + (qIdx + 1) + '</button>';
      }).join('');

      return (
        '<div class="card quiz-topbar">' +
          '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
            '<strong>' + escapeHtml(sess.title) + '</strong>' +
            '<span class="badge badge-primary">Đã làm: ' + answeredCount + ' / ' + sess.items.length + '</span>' +
            (flaggedCount > 0 ? '<span class="badge badge-warning">⚑ Đặt cờ: ' + flaggedCount + '</span>' : '') +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:12px;">' +
            '<div class="' + timerCls + '" id="exam-timer-box" aria-live="off">' +
              getIconSvg('timer') +
              '<span id="exam-countdown-value">' + formatDuration(remSec) + '</span>' +
            '</div>' +
            '<button type="button" class="btn btn-primary" id="submit-exam-btn" data-action="exam-submit">Nộp bài</button>' +
          '</div>' +
        '</div>' +

        '<div class="exam-workspace">' +
          '<article class="card question-card">' +
            '<div class="question-meta-bar">' +
              '<div class="question-badges">' +
                '<span class="badge badge-primary">Câu ' + (idx + 1) + ' / ' + sess.items.length + '</span>' +
                '<span class="badge" style="background:' + hexToRgba(item.moduleColor, 0.14) + ';color:' + escapeHtml(item.moduleColor) + ';">' + escapeHtml(item.moduleName) + '</span>' +
                '<span class="badge ' + (item.type === 'clinical' ? 'badge-purple' : 'badge-neutral') + '">' + (item.type === 'clinical' ? 'Ca lâm sàng' : 'Lý thuyết') + '</span>' +
              '</div>' +
              '<div class="question-tools">' +
                '<button type="button" class="flag-btn ' + (item.flagged ? 'is-active' : '') + '" data-action="exam-toggle-flag">' +
                  '<span>' + (item.flagged ? '⚑ Đã đặt cờ xem lại' : '⚐ Đặt cờ xem lại (F)') + '</span>' +
                '</button>' +
                '<button type="button" class="star-btn ' + (isBookmarked ? 'is-active' : '') + '" data-action="toggle-bookmark" data-qid="' + escapeHtml(item.questionId) + '">' +
                  '<span>' + (isBookmarked ? '★' : '☆') + '</span>' +
                '</button>' +
              '</div>' +
            '</div>' +

            '<h2 class="question-stem">Câu ' + (idx + 1) + ': ' + escapeHtml(item.stem) + '</h2>' +
            '<div class="options-list">' + optionsHtml + '</div>' +

            '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:22px;padding-top:16px;border-top:1px solid var(--border-subtle);">' +
              '<button type="button" class="btn btn-secondary" data-action="exam-prev"' + (idx === 0 ? ' disabled' : '') + '>← Câu trước</button>' +
              '<span style="font-size:0.8rem;color:var(--text-muted);">Đáp án được bảo mật đến khi Nộp bài</span>' +
              (idx < sess.items.length - 1
                ? '<button type="button" class="btn btn-primary" data-action="exam-next">Câu tiếp theo →</button>'
                : '<button type="button" class="btn btn-success" data-action="exam-submit">Nộp bài thi →</button>') +
            '</div>' +
          '</article>' +

          '<aside class="card qnav-panel" aria-label="Bảng điều hướng câu hỏi">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
              '<strong style="font-size:0.9rem;">Bảng câu hỏi</strong>' +
              '<span style="font-size:0.78rem;color:var(--text-muted);">Còn trống: ' + (sess.items.length - answeredCount) + '</span>' +
            '</div>' +
            '<div class="qnav-grid">' + navCellsHtml + '</div>' +
            '<div class="qnav-legend">' +
              '<span>■ Chưa làm (' + (sess.items.length - answeredCount) + ')</span>' +
              '<span style="color:var(--primary);font-weight:700;">■ Đã chọn (' + answeredCount + ')</span>' +
              '<span style="color:var(--warning-text);font-weight:700;">⚑ Đặt cờ (' + flaggedCount + ')</span>' +
            '</div>' +
          '</aside>' +
        '</div>'
      );
    }

    // Mode 3: Detailed Post-Submit Score Report
    var rep = sess.report;
    var grade = getGradeClassification(rep.score10);
    var lettersRep = ['A', 'B', 'C', 'D'];

    var modRowsHtml = rep.moduleBreakdown.map(function (m) {
      var p = pct(m.correct, m.total);
      var mScore10 = m.total > 0 ? ((m.correct / m.total) * 10).toFixed(1) : '0.0';
      return (
        '<div style="display:flex;flex-direction:column;gap:6px;padding:12px;border-radius:10px;background:var(--bg-subtle);">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;font-size:0.88rem;font-weight:700;">' +
            '<span style="color:' + escapeHtml(m.color) + ';">' + escapeHtml(m.moduleName) + '</span>' +
            '<span>' + m.correct + '/' + m.total + ' câu (' + p + '% · ' + mScore10 + '/10)</span>' +
          '</div>' +
          '<div class="progress-track"><div class="progress-fill" style="width:' + p + '%;background:' + escapeHtml(m.color) + ';"></div></div>' +
        '</div>'
      );
    }).join('');

    var lessonRowsHtml = rep.lessonBreakdown.map(function (l) {
      var needsUrgentReview = l.pct < 60;
      return (
        '<tr>' +
          '<td>' +
            '<span class="badge" style="margin-right:6px;background:' + hexToRgba(l.moduleColor, 0.14) + ';color:' + escapeHtml(l.moduleColor) + ';">' + escapeHtml(l.moduleShortName) + '</span>' +
            '<strong>' + escapeHtml(l.lessonTitle) + '</strong>' +
          '</td>' +
          '<td style="font-family:var(--font-mono);font-weight:700;">' + l.correct + '/' + l.total + ' (' + l.pct + '%)</td>' +
          '<td>' +
            (needsUrgentReview
              ? '<span class="badge badge-danger">Cần ôn lại ngay</span>'
              : (l.pct < 80 ? '<span class="badge badge-warning">Cần củng cố</span>' : '<span class="badge badge-success">Tốt</span>')) +
          '</td>' +
          '<td>' +
            '<button type="button" class="btn ' + (needsUrgentReview ? 'btn-danger-soft' : 'btn-subtle') + ' btn-sm" data-action="open-lesson" data-lesson-id="' + escapeHtml(l.lessonId) + '">Đọc đề cương</button>' +
          '</td>' +
        '</tr>'
      );
    }).join('');

    var rf = sess.reviewFilter || 'all';
    var filteredReviewItems = sess.items
      .map(function (it, idx) { return { item: it, num: idx + 1 }; })
      .filter(function (entry) {
        var it = entry.item;
        if (rf === 'wrong') return it.chosenIndex !== it.answerIndex;
        if (rf === 'flagged') return it.flagged;
        if (rf === 'correct') return it.chosenIndex === it.answerIndex;
        return true;
      });

    var reviewCardsHtml = filteredReviewItems.map(function (entry) {
      var it = entry.item;
      var num = entry.num;
      var isUnanswered = it.chosenIndex === null;
      var isRight = !isUnanswered && it.chosenIndex === it.answerIndex;
      var isBookmarked = Boolean(store.bookmarks[it.questionId]);

      var optsHtml = it.options.map(function (optText, oIdx) {
        var cls = 'option-btn is-locked';
        var tag = '';
        if (oIdx === it.answerIndex) {
          cls += ' is-correct';
          tag = '<span class="option-status-tag badge-success">✓ Đáp án đúng</span>';
        } else if (!isUnanswered && oIdx === it.chosenIndex) {
          cls += ' is-wrong';
          tag = '<span class="option-status-tag badge-danger">✗ Bạn chọn</span>';
        } else {
          cls += ' is-dimmed';
        }
        return (
          '<div class="' + cls + '">' +
            '<span class="option-letter">' + lettersRep[oIdx] + '</span>' +
            '<span class="option-content">' + escapeHtml(optText) + '</span>' +
            tag +
          '</div>'
        );
      }).join('');

      return (
        '<article class="card question-card">' +
          '<div class="question-meta-bar">' +
            '<div class="question-badges">' +
              '<span class="badge ' + (isRight ? 'badge-success' : 'badge-danger') + '">Câu ' + num + ' · ' + (isRight ? 'Đúng' : (isUnanswered ? 'Chưa trả lời' : 'Sai')) + '</span>' +
              (it.flagged ? '<span class="badge badge-warning">⚑ Đã đặt cờ</span>' : '') +
              '<span class="badge" style="background:' + hexToRgba(it.moduleColor, 0.14) + ';color:' + escapeHtml(it.moduleColor) + ';">' + escapeHtml(it.moduleShortName) + '</span>' +
              '<button type="button" class="badge badge-neutral" style="border:none;cursor:pointer;" data-action="open-lesson" data-lesson-id="' + escapeHtml(it.lessonId) + '">' + escapeHtml(it.lessonTitle) + ' ↗</button>' +
            '</div>' +
            '<button type="button" class="star-btn ' + (isBookmarked ? 'is-active' : '') + '" data-action="toggle-bookmark" data-qid="' + escapeHtml(it.questionId) + '">' +
              '<span>' + (isBookmarked ? '★ Đã lưu' : '☆ Gắn sao') + '</span>' +
            '</button>' +
          '</div>' +
          '<h3 class="question-stem">' + escapeHtml(it.stem) + '</h3>' +
          '<div class="options-list">' + optsHtml + '</div>' +
          '<div class="explanation-box ' + (isRight ? 'is-correct-fb' : 'is-wrong-fb') + '">' +
            '<div class="explanation-title"><span>Giải thích chi tiết (Đáp án ' + lettersRep[it.answerIndex] + ')</span></div>' +
            '<p class="explanation-text">' + escapeHtml(it.explanation) + '</p>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    var missedOrSkippedCount = sess.items.filter(function (i) { return i.chosenIndex !== i.answerIndex; }).length;

    return (
      '<section>' +
        '<div class="card score-hero-card">' +
          '<div class="score-circle-box">' +
            '<div class="score-big-badge">' +
              '<span class="score-num">' + rep.score10.toFixed(2) + '</span>' +
              '<span class="score-denom">THANG 10</span>' +
            '</div>' +
            '<div>' +
              '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">' +
                '<span class="badge ' + grade.cls + '">' + escapeHtml(grade.label) + '</span>' +
                '<span class="badge badge-neutral">Thời gian làm: ' + formatDuration(rep.durationSec) + '</span>' +
              '</div>' +
              '<h1 style="margin:0 0 6px;font-size:1.4rem;font-weight:800;">Kết quả: ' + escapeHtml(sess.title) + '</h1>' +
              '<p style="margin:0;color:var(--text-secondary);font-size:0.94rem;">' +
                'Đúng <strong>' + rep.correct + '/' + rep.total + '</strong> câu (<strong>' + rep.accuracyPct + '%</strong>) · Sai: <strong>' + rep.wrong + '</strong> · Chưa làm: <strong>' + rep.unanswered + '</strong> · Đặt cờ: <strong>' + rep.flagged + '</strong>' +
              '</p>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
            (missedOrSkippedCount > 0
              ? '<button type="button" class="btn btn-danger-soft" data-action="exam-retry-missed">Luyện lại ' + missedOrSkippedCount + ' câu sai / chưa làm</button>'
              : '') +
            '<button type="button" class="btn btn-primary" data-action="exam-new-lobby">Chọn đề thi thử khác</button>' +
          '</div>' +
        '</div>' +

        '<div class="report-analytics-grid">' +
          '<div class="card panel-card">' +
            '<h2 class="section-title">' + getIconSvg('activity') + '<span>Phân tích theo Phân môn</span></h2>' +
            '<div style="display:flex;flex-direction:column;gap:10px;">' + modRowsHtml + '</div>' +
          '</div>' +

          '<div class="card panel-card">' +
            '<div class="section-header-row" style="margin-bottom:4px;">' +
              '<h2 class="section-title">' + getIconSvg('book') + '<span>Phân tích theo Bài giảng</span></h2>' +
              '<span class="badge badge-danger">&lt; 60%: Cần ôn lại ngay</span>' +
            '</div>' +
            '<div class="study-table-wrap" style="max-height:320px;overflow-y:auto;margin-top:4px;">' +
              '<table class="study-table">' +
                '<thead><tr><th>Bài giảng</th><th>Kết quả</th><th>Đánh giá</th><th>Hành động</th></tr></thead>' +
                '<tbody>' + lessonRowsHtml + '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="section-header-row">' +
          '<h2 class="section-title">' + getIconSvg('check-square') + '<span>Chi tiết từng câu hỏi &amp; Giải thích</span></h2>' +
          '<div class="segmented-pills">' +
            '<button type="button" class="filter-pill ' + (rf === 'all' ? 'is-active' : '') + '" data-action="exam-review-filter" data-rfilter="all">Tất cả (' + sess.items.length + ')</button>' +
            '<button type="button" class="filter-pill ' + (rf === 'wrong' ? 'is-active' : '') + '" data-action="exam-review-filter" data-rfilter="wrong">Câu sai / Trống (' + missedOrSkippedCount + ')</button>' +
            '<button type="button" class="filter-pill ' + (rf === 'flagged' ? 'is-active' : '') + '" data-action="exam-review-filter" data-rfilter="flagged">Câu đặt cờ ⚑ (' + rep.flagged + ')</button>' +
            '<button type="button" class="filter-pill ' + (rf === 'correct' ? 'is-active' : '') + '" data-action="exam-review-filter" data-rfilter="correct">Câu đúng (' + rep.correct + ')</button>' +
          '</div>' +
        '</div>' +

        '<div class="review-list">' +
          (reviewCardsHtml || '<div class="card empty-state-card"><p>Không có câu hỏi nào trong bộ lọc này.</p></div>') +
        '</div>' +
      '</section>'
    );
  }

  /* ------------------------------------------------------------------------
     15. View 6: Ngân hàng câu sai & Đánh dấu (Mistake Bank & Bookmarks)
     ------------------------------------------------------------------------ */
  function getFilteredMistakeOrBookmarkQuestions() {
    var sourceMap = uiState.mistakesTab === 'mistakes' ? store.mistakes : store.bookmarks;
    var ids = Object.keys(sourceMap).filter(function (id) { return Boolean(catalog.questionsById[id]); });

    ids.sort(function (a, b) {
      if (uiState.mistakesTab === 'mistakes') {
        return (store.mistakes[b].lastWrongAt || 0) - (store.mistakes[a].lastWrongAt || 0);
      }
      return (store.bookmarks[b] || 0) - (store.bookmarks[a] || 0);
    });

    return ids
      .map(function (id) { return catalog.questionsById[id]; })
      .filter(function (q) {
        if (uiState.mistakesModuleFilter !== 'all' && q.moduleId !== uiState.mistakesModuleFilter) return false;
        if (uiState.mistakesLessonFilter !== 'all' && q.lessonId !== uiState.mistakesLessonFilter) return false;
        return true;
      });
  }

  function renderMistakesView() {
    var allMistakeCount = Object.keys(store.mistakes).filter(function (id) { return Boolean(catalog.questionsById[id]); }).length;
    var allBookmarkCount = Object.keys(store.bookmarks).filter(function (id) { return Boolean(catalog.questionsById[id]); }).length;

    var availLessons = catalog.allLessons.filter(function (l) {
      return uiState.mistakesModuleFilter === 'all' || l.moduleId === uiState.mistakesModuleFilter;
    });
    if (uiState.mistakesLessonFilter !== 'all' && !availLessons.some(function (l) { return l.id === uiState.mistakesLessonFilter; })) {
      uiState.mistakesLessonFilter = 'all';
    }

    var questions = getFilteredMistakeOrBookmarkQuestions();
    var masteredInMistakesCount = Object.keys(store.mistakes).filter(function (id) {
      return catalog.questionsById[id] && store.mistakes[id].streakRight > 0;
    }).length;

    var headerCardHtml =
      '<section class="card mistakes-header-card">' +
        '<div class="subtabs-row">' +
          '<div class="subtab-group" role="tablist">' +
            '<button type="button" class="subtab-btn ' + (uiState.mistakesTab === 'mistakes' ? 'is-active' : '') + '" data-action="mistakes-switch-tab" data-tab="mistakes">Ngân hàng câu sai (' + allMistakeCount + ')</button>' +
            '<button type="button" class="subtab-btn ' + (uiState.mistakesTab === 'bookmarks' ? 'is-active' : '') + '" data-action="mistakes-switch-tab" data-tab="bookmarks">Câu hỏi đánh dấu ★ (' + allBookmarkCount + ')</button>' +
          '</div>' +

          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-subtle btn-sm" data-action="mistakes-toggle-reveal">' +
              (uiState.mistakesRevealAll ? 'Ẩn bớt đáp án để tự nhẩm' : 'Hiện tất cả đáp án &amp; giải thích') +
            '</button>' +
            (uiState.mistakesTab === 'mistakes' && masteredInMistakesCount > 0
              ? '<button type="button" class="btn btn-success-soft btn-sm" data-action="mistakes-clear-streaked">Xóa ' + masteredInMistakesCount + ' câu đã làm đúng lại</button>'
              : '') +
            '<button type="button" class="btn btn-primary btn-sm" data-action="mistakes-start-quiz"' + (questions.length === 0 ? ' disabled' : '') + '>' +
              getIconSvg('check-square') + '<span>Luyện lại thành đề (' + questions.length + ' câu)</span>' +
            '</button>' +
          '</div>' +
        '</div>' +

        '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;">' +
          '<div>' +
            '<label class="form-label" for="mb-mod-select">Lọc theo phân môn</label>' +
            '<select id="mb-mod-select" class="form-select">' +
              '<option value="all"' + (uiState.mistakesModuleFilter === 'all' ? ' selected' : '') + '>Tất cả phân môn</option>' +
              catalog.modules.map(function (m) {
                return '<option value="' + escapeHtml(m.id) + '"' + (uiState.mistakesModuleFilter === m.id ? ' selected' : '') + '>' + escapeHtml(m.name) + '</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<div>' +
            '<label class="form-label" for="mb-les-select">Lọc theo bài học</label>' +
            '<select id="mb-les-select" class="form-select">' +
              '<option value="all"' + (uiState.mistakesLessonFilter === 'all' ? ' selected' : '') + '>Tất cả bài học</option>' +
              availLessons.map(function (l) {
                return '<option value="' + escapeHtml(l.id) + '"' + (uiState.mistakesLessonFilter === l.id ? ' selected' : '') + '>[' + escapeHtml(l.moduleShortName) + '] ' + escapeHtml(l.title) + '</option>';
              }).join('') +
            '</select>' +
          '</div>' +
        '</div>' +
      '</section>';

    if (questions.length === 0) {
      var emptyMsg = uiState.mistakesTab === 'mistakes'
        ? 'Ngân hàng câu sai đang trống! Khi bạn làm sai câu hỏi ở mục Trắc nghiệm hoặc Thi thử, câu hỏi sẽ tự động được lưu về đây để bạn ôn tập triệt để.'
        : 'Bạn chưa gắn sao (★) câu hỏi nào. Nhấn nút "☆ Gắn sao" ở bất kỳ câu hỏi trắc nghiệm nào để lưu lại ôn trước giờ thi.';
      return (
        renderActiveExamBannerHtml() +
        headerCardHtml +
        '<div class="card empty-state-card">' +
          '<div class="empty-state-icon">' + getIconSvg(uiState.mistakesTab === 'mistakes' ? 'check-square' : 'alert') + '</div>' +
          '<h3 style="margin:0 0 8px;color:var(--text-primary);">' + (uiState.mistakesTab === 'mistakes' ? 'Không có câu sai tồn đọng' : 'Chưa có câu hỏi đánh dấu') + '</h3>' +
          '<p style="max-width:540px;margin:0 auto 18px;">' + emptyMsg + '</p>' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="goto-view" data-view="practice">Đến mục Luyện tập Trắc nghiệm</button>' +
        '</div>'
      );
    }

    var letters = ['A', 'B', 'C', 'D'];
    var listHtml = '<div class="review-list">' + questions.map(function (q, idx) {
      var mInfo = store.mistakes[q.id];
      var isBookmarked = Boolean(store.bookmarks[q.id]);
      var trialChoice = uiState.mistakeTrialAnswers.hasOwnProperty(q.id) ? uiState.mistakeTrialAnswers[q.id] : null;
      var revealed = uiState.mistakesRevealAll || trialChoice !== null;
      var trialRight = trialChoice !== null && trialChoice === q.answerIndex;

      var optsHtml = q.options.map(function (optText, oIdx) {
        var cls = 'option-btn';
        var tag = '';
        if (revealed) {
          cls += ' is-locked';
          if (oIdx === q.answerIndex) {
            cls += ' is-correct';
            tag = '<span class="option-status-tag badge-success">✓ Đáp án đúng</span>';
          } else if (trialChoice === oIdx) {
            cls += ' is-wrong';
            tag = '<span class="option-status-tag badge-danger">✗ Bạn chọn</span>';
          } else {
            cls += ' is-dimmed';
          }
        }
        return (
          '<button type="button" class="' + cls + '" data-action="mistake-trial-pick" data-qid="' + escapeHtml(q.id) + '" data-opt-index="' + oIdx + '"' + (revealed ? ' disabled' : '') + '>' +
            '<span class="option-letter">' + letters[oIdx] + '</span>' +
            '<span class="option-content">' + escapeHtml(optText) + '</span>' +
            tag +
          '</button>'
        );
      }).join('');

      return (
        '<article class="card question-card">' +
          '<div class="question-meta-bar">' +
            '<div class="question-badges">' +
              '<span class="badge" style="background:' + hexToRgba(q.moduleColor, 0.14) + ';color:' + escapeHtml(q.moduleColor) + ';">' + escapeHtml(q.moduleShortName) + '</span>' +
              '<button type="button" class="badge badge-neutral" style="border:none;cursor:pointer;" data-action="open-lesson" data-lesson-id="' + escapeHtml(q.lessonId) + '">' + escapeHtml(q.lessonTitle) + ' ↗</button>' +
              (mInfo ? '<span class="badge badge-danger">Sai ' + mInfo.wrongCount + ' lần</span>' : '') +
              (mInfo && mInfo.streakRight > 0 ? '<span class="badge badge-success">Đã làm đúng lại</span>' : '') +
            '</div>' +
            '<div class="question-tools">' +
              '<button type="button" class="star-btn ' + (isBookmarked ? 'is-active' : '') + '" data-action="toggle-bookmark" data-qid="' + escapeHtml(q.questionId || q.id) + '">' +
                '<span>' + (isBookmarked ? '★ Đã lưu' : '☆ Gắn sao') + '</span>' +
              '</button>' +
              (mInfo
                ? '<button type="button" class="btn btn-success-soft btn-sm" data-action="graduate-mistake" data-qid="' + escapeHtml(q.id) + '">✓ Đã nắm vững (Xóa)</button>'
                : '') +
            '</div>' +
          '</div>' +

          '<h3 class="question-stem">' + (idx + 1) + '. ' + escapeHtml(q.stem) + '</h3>' +
          '<div class="options-list">' + optsHtml + '</div>' +

          (revealed
            ? '<div class="explanation-box ' + (trialChoice === null || trialRight ? 'is-correct-fb' : 'is-wrong-fb') + '">' +
                '<div class="explanation-title">' +
                  '<span>Giải thích chi tiết (Đáp án ' + letters[q.answerIndex] + ')</span>' +
                  '<button type="button" class="btn btn-subtle btn-sm" data-action="open-lesson" data-lesson-id="' + escapeHtml(q.lessonId) + '">Đọc đề cương bài này ↗</button>' +
                '</div>' +
                '<p class="explanation-text">' + escapeHtml(q.explanation) + '</p>' +
              '</div>'
            : '<div style="margin-top:10px;font-size:0.8rem;color:var(--text-muted);">Chọn 1 phương án để tự kiểm tra lại trí nhớ và xem giải thích.</div>') +
        '</article>'
      );
    }).join('') + '</div>';

    return renderActiveExamBannerHtml() + headerCardHtml + listHtml;
  }

  /* ------------------------------------------------------------------------
     16. View 7: Global Instant Search Modal (Cmd/Ctrl + K)
     ------------------------------------------------------------------------ */
  function openSearchModal() {
    if (typeof document === 'undefined') return;
    var modal = document.getElementById('search-modal');
    var input = document.getElementById('global-search-input');
    if (!modal || !input) return;

    uiState.searchOpen = true;
    modal.hidden = false;
    renderSearchResults();
    input.focus();
    input.select();
  }

  function closeSearchModal() {
    if (typeof document === 'undefined') return;
    var modal = document.getElementById('search-modal');
    if (modal) modal.hidden = true;
    uiState.searchOpen = false;
  }

  function renderSearchResults() {
    if (typeof document === 'undefined') return;
    var container = document.getElementById('global-search-results');
    if (!container) return;

    // Sync filter chip active classes
    var chips = document.querySelectorAll('#search-type-filters .search-chip');
    chips.forEach(function (chip) {
      chip.classList.toggle('is-active', chip.getAttribute('data-stype') === uiState.searchTypeFilter);
    });

    var q = uiState.searchQuery.trim();
    if (!q) {
      uiState.searchResults = [];
      uiState.searchActiveIdx = 0;
      container.innerHTML =
        '<div style="padding:26px 18px;text-align:center;color:var(--text-muted);font-size:0.88rem;">' +
          '<p style="margin:0 0 10px;font-weight:600;color:var(--text-secondary);">Nhập từ khóa y khoa bất kỳ (có dấu hoặc không dấu)</p>' +
          '<p style="margin:0;">Tìm nhanh qua toàn bộ <strong>' + catalog.allLessons.length + ' bài đề cương</strong>, <strong>bảng phân loại/xét nghiệm</strong>, <strong>' + catalog.allFlashcards.length + ' flashcards</strong> và <strong>' + catalog.allQuestions.length + ' câu trắc nghiệm</strong>.</p>' +
        '</div>';
      return;
    }

    var results = searchIndexQuery(catalog.searchEntries, q, uiState.searchTypeFilter, 40);
    uiState.searchResults = results;
    if (uiState.searchActiveIdx >= results.length) uiState.searchActiveIdx = 0;

    if (results.length === 0) {
      container.innerHTML =
        '<div style="padding:28px 16px;text-align:center;color:var(--text-muted);font-size:0.9rem;">' +
          'Không tìm thấy kết quả nào khớp với <strong>"' + escapeHtml(q) + '"</strong>.' +
        '</div>';
      return;
    }

    container.innerHTML = results.map(function (entry, idx) {
      var isSel = idx === uiState.searchActiveIdx;
      return (
        '<button type="button" class="search-result-item ' + (isSel ? 'is-selected' : '') + '" data-action="search-pick-result" data-sidx="' + idx + '">' +
          '<div class="search-result-top">' +
            '<span class="badge" style="background:' + hexToRgba(entry.moduleColor, 0.14) + ';color:' + escapeHtml(entry.moduleColor) + ';">' + escapeHtml(entry.moduleShortName) + '</span>' +
            '<span class="badge badge-neutral">' + escapeHtml(entry.kindLabel) + '</span>' +
          '</div>' +
          '<div class="search-result-title">' + highlightMatchHtml(entry.title, q) + '</div>' +
          (entry.text ? '<div class="search-result-snippet">' + highlightMatchHtml(entry.text, q) + '</div>' : '') +
        '</button>'
      );
    }).join('');
  }

  function navigateToSearchResult(entry) {
    if (!entry) return;
    closeSearchModal();

    if (entry.kind === 'lesson' || entry.kind === 'pearl') {
      uiState.currentView = 'study';
      uiState.studyModuleFilter = 'all';
      uiState.studySearchQuery = '';
      uiState.activeLessonId = entry.lessonId;
      uiState.pendingScrollDomId = entry.targetDomId || null;
      store.lastStudiedLessonId = entry.lessonId;
      saveStore(store);
      renderApp();
      return;
    }

    if (entry.kind === 'flashcard') {
      uiState.currentView = 'flashcards';
      uiState.fcModuleFilter = entry.moduleId;
      uiState.fcLessonFilter = entry.lessonId;
      uiState.fcTagFilter = 'all';
      uiState.fcStatusFilter = 'all';
      uiState.fcShuffle = false;
      rebuildFlashcardDeck(entry.flashcardId);
      renderApp();
      return;
    }

    if (entry.kind === 'question') {
      var lesson = catalog.lessonsById[entry.lessonId];
      var qObj = catalog.questionsById[entry.questionId];
      if (lesson && qObj) {
        startPracticeSessionFromQuestions(lesson.questions, 'Bài giảng · ' + lesson.title, false, false);
        var foundIdx = uiState.practiceSession.items.findIndex(function (it) {
          return it.questionId === qObj.id;
        });
        if (foundIdx !== -1) {
          uiState.practiceSession.currentIndex = foundIdx;
          renderApp();
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     17. Backup / Restore / Reset Progress
     ------------------------------------------------------------------------ */
  function exportProgressJson() {
    if (typeof document === 'undefined') return;
    try {
      var payload = JSON.stringify(store, null, 2);
      var blob = new Blob([payload], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      var dateStr = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = 'ycs4-tien-do-' + dateStr + '.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      showToast('Đã xuất tệp sao lưu tiến độ (.json).', 'success');
    } catch (e) {
      showToast('Không thể xuất tệp sao lưu.', 'danger');
    }
  }

  function handleImportProgressFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (ev) {
      try {
        var parsed = JSON.parse(String(ev.target.result || ''));
        if (!parsed || typeof parsed !== 'object') throw new Error('Invalid JSON');
        store = sanitizeStoreObject(parsed);
        saveStore(store);
        uiState.fcNeedsRebuild = true;
        updateHeaderMistakeBadge();
        renderApp();
        showToast('Đã khôi phục tiến độ học tập thành công!', 'success');
      } catch (err) {
        showToast('Tệp JSON không hợp lệ. Vui lòng kiểm tra lại.', 'danger');
      }
    };
    reader.readAsText(file);
  }

  function promptResetProgress() {
    openConfirmDialog({
      title: 'Đặt lại toàn bộ tiến độ học tập?',
      message: 'Toàn bộ đánh dấu hoàn thành đề cương, mức độ thuộc Flashcards, Ngân hàng câu sai và lịch sử Thi thử sẽ bị xóa. Bạn nên Xuất tiến độ (JSON) trước nếu muốn lưu trữ.',
      okLabel: 'Xóa & Đặt lại từ đầu',
      cancelLabel: 'Giữ lại tiến độ',
      danger: true,
      onConfirm: function () {
        store = createEmptyStore();
        saveStore(store);
        uiState.fcNeedsRebuild = true;
        uiState.mistakeTrialAnswers = {};
        updateHeaderMistakeBadge();
        renderApp();
        showToast('Đã đặt lại toàn bộ tiến độ học tập.', 'warning');
      }
    });
  }

  /* ------------------------------------------------------------------------
     18. Master Render & Post-Render Scroll Handling
     ------------------------------------------------------------------------ */
  function renderApp() {
    if (typeof document === 'undefined') return;
    var main = document.getElementById('app-main');
    if (!main) return;

    updateNavHighlight();
    updateHeaderMistakeBadge();

    var html = '';
    switch (uiState.currentView) {
      case 'study':
        html = renderStudyView();
        break;
      case 'flashcards':
        html = renderFlashcardsView();
        break;
      case 'practice':
        html = renderPracticeView();
        break;
      case 'exam':
        html = renderExamView();
        break;
      case 'mistakes':
        html = renderMistakesView();
        break;
      case 'dashboard':
      default:
        html = renderDashboardView();
        break;
    }

    main.innerHTML = html;

    if (uiState.currentView === 'study' && uiState.pendingScrollDomId) {
      var targetId = uiState.pendingScrollDomId;
      uiState.pendingScrollDomId = null;
      setTimeout(function () {
        var el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          el.classList.add('jump-highlight');
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 30);
    }
  }

  /* ------------------------------------------------------------------------
     19. Event Delegation & Keyboard Shortcuts Binding
     ------------------------------------------------------------------------ */
  function switchView(viewName) {
    uiState.currentView = viewName;
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openStudyLesson(lessonId) {
    if (!catalog.lessonsById[lessonId]) return;
    uiState.currentView = 'study';
    uiState.activeLessonId = lessonId;
    store.lastStudiedLessonId = lessonId;
    saveStore(store);
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handlePracticeAnswer(optIndex) {
    var sess = uiState.practiceSession;
    if (!sess || uiState.practiceMode !== 'session') return;
    var item = sess.items[sess.currentIndex];
    if (!item || item.chosenIndex !== null) return;
    if (optIndex < 0 || optIndex > 3) return;

    item.chosenIndex = optIndex;
    var isRight = optIndex === item.answerIndex;
    recordQuestionAttempt(item.questionId, isRight);
    renderApp();
  }

  function handleExamSelectOption(optIndex) {
    var sess = uiState.examSession;
    if (!sess || uiState.examMode !== 'running') return;
    var item = sess.items[sess.currentIndex];
    if (!item || optIndex < 0 || optIndex > 3) return;
    item.chosenIndex = optIndex;
    renderApp();
  }

  function handleFlashcardRate(rating) {
    if (uiState.fcDeckIds.length === 0) return;
    var curId = uiState.fcDeckIds[uiState.fcIndex];
    rateFlashcard(curId, rating);

    // Move smoothly to next card in current deck
    if (uiState.fcStatusFilter !== 'all') {
      // Rebuild deck if filtering by SRS status
      var nextCandidateId = uiState.fcDeckIds[uiState.fcIndex + 1] || null;
      rebuildFlashcardDeck(nextCandidateId);
    } else {
      uiState.fcFlipped = false;
      if (uiState.fcIndex < uiState.fcDeckIds.length - 1) {
        uiState.fcIndex += 1;
      }
    }
    renderApp();
  }

  function bindDomEvents() {
    if (typeof document === 'undefined') return;

    // Header navigation
    var brandBtn = document.getElementById('brand-home-btn');
    if (brandBtn) {
      brandBtn.addEventListener('click', function () { switchView('dashboard'); });
    }

    var mainNav = document.getElementById('main-nav');
    if (mainNav) {
      mainNav.addEventListener('click', function (e) {
        var btn = e.target.closest('.nav-tab[data-view]');
        if (!btn) return;
        switchView(btn.getAttribute('data-view'));
      });
    }

    // Theme toggle
    var themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        var next = cur === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      });
    }

    // Search Modal triggers
    var openSearchBtn = document.getElementById('open-search-btn');
    if (openSearchBtn) openSearchBtn.addEventListener('click', openSearchModal);

    var closeSearchBtn = document.getElementById('close-search-btn');
    if (closeSearchBtn) closeSearchBtn.addEventListener('click', closeSearchModal);

    var searchModal = document.getElementById('search-modal');
    if (searchModal) {
      searchModal.addEventListener('click', function (e) {
        if (e.target === searchModal) closeSearchModal();
        var chip = e.target.closest('.search-chip[data-stype]');
        if (chip) {
          uiState.searchTypeFilter = chip.getAttribute('data-stype');
          uiState.searchActiveIdx = 0;
          renderSearchResults();
          return;
        }
        var resBtn = e.target.closest('[data-action="search-pick-result"]');
        if (resBtn) {
          var sIdx = parseInt(resBtn.getAttribute('data-sidx'), 10);
          if (uiState.searchResults[sIdx]) {
            navigateToSearchResult(uiState.searchResults[sIdx]);
          }
        }
      });
    }

    var searchInput = document.getElementById('global-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        uiState.searchQuery = e.target.value;
        uiState.searchActiveIdx = 0;
        renderSearchResults();
      });
    }

    // Confirm Modal buttons
    var confirmModal = document.getElementById('confirm-modal');
    var confirmOk = document.getElementById('confirm-modal-ok');
    var confirmCancel = document.getElementById('confirm-modal-cancel');
    if (confirmCancel) confirmCancel.addEventListener('click', closeConfirmDialog);
    if (confirmModal) {
      confirmModal.addEventListener('click', function (e) {
        if (e.target === confirmModal) closeConfirmDialog();
      });
    }
    if (confirmOk) {
      confirmOk.addEventListener('click', function () {
        var cb = uiState.confirmCallback;
        closeConfirmDialog();
        if (typeof cb === 'function') cb();
      });
    }

    // Import progress file input
    var importInput = document.getElementById('import-progress-input');
    if (importInput) {
      importInput.addEventListener('change', function (e) {
        var file = e.target.files && e.target.files[0];
        if (file) handleImportProgressFile(file);
        e.target.value = '';
      });
    }

    // Delegated clicks inside #app-main
    var appMain = document.getElementById('app-main');
    if (!appMain) return;

    appMain.addEventListener('click', function (e) {
      // Allow nested buttons inside flashcard face (e.g. "Mở đề cương bài này") without flipping
      var actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;
      var action = actionEl.getAttribute('data-action');

      switch (action) {
        case 'goto-view':
          switchView(actionEl.getAttribute('data-view'));
          break;

        case 'quick-mock-60':
          startMockExam('standard60');
          break;

        case 'open-lesson':
          e.stopPropagation();
          openStudyLesson(actionEl.getAttribute('data-lesson-id'));
          break;

        case 'module-study':
          uiState.studyModuleFilter = actionEl.getAttribute('data-module-id') || 'all';
          openStudyLesson(actionEl.getAttribute('data-lesson-id'));
          break;

        case 'module-flashcards':
          uiState.fcModuleFilter = actionEl.getAttribute('data-module-id') || 'all';
          uiState.fcLessonFilter = 'all';
          uiState.fcTagFilter = 'all';
          uiState.fcStatusFilter = 'all';
          uiState.fcNeedsRebuild = true;
          switchView('flashcards');
          break;

        case 'flashcards-lesson':
          uiState.fcModuleFilter = actionEl.getAttribute('data-module-id') || 'all';
          uiState.fcLessonFilter = actionEl.getAttribute('data-lesson-id') || 'all';
          uiState.fcTagFilter = 'all';
          uiState.fcStatusFilter = 'all';
          uiState.fcNeedsRebuild = true;
          switchView('flashcards');
          break;

        case 'module-practice': {
          var modId = actionEl.getAttribute('data-module-id') || 'all';
          uiState.practiceConfig.moduleId = modId;
          uiState.practiceConfig.lessonId = 'all';
          uiState.practiceConfig.qType = 'all';
          uiState.practiceConfig.difficulty = 'all';
          uiState.practiceConfig.count = '20';
          uiState.currentView = 'practice';
          startConfiguredPracticeSession();
          break;
        }

        case 'practice-lesson': {
          var pModId = actionEl.getAttribute('data-module-id') || 'all';
          var pLesId = actionEl.getAttribute('data-lesson-id') || 'all';
          uiState.practiceConfig.moduleId = pModId;
          uiState.practiceConfig.lessonId = pLesId;
          uiState.practiceConfig.qType = 'all';
          uiState.practiceConfig.difficulty = 'all';
          uiState.practiceConfig.count = 'all';
          uiState.currentView = 'practice';
          startConfiguredPracticeSession();
          break;
        }

        case 'export-progress':
          exportProgressJson();
          break;

        case 'trigger-import-progress':
          if (importInput) importInput.click();
          break;

        case 'reset-progress':
          promptResetProgress();
          break;

        // Study Guide actions
        case 'study-mod-filter':
          uiState.studyModuleFilter = actionEl.getAttribute('data-module-id') || 'all';
          renderApp();
          break;

        case 'select-study-lesson':
          openStudyLesson(actionEl.getAttribute('data-lesson-id'));
          break;

        case 'toggle-lesson-done': {
          var lId = actionEl.getAttribute('data-lesson-id');
          var nowDone = toggleLessonCompleted(lId);
          showToast(nowDone ? 'Đã đánh dấu hoàn thành bài giảng!' : 'Đã bỏ đánh dấu hoàn thành bài giảng.', 'success');
          renderApp();
          break;
        }

        // Flashcards actions
        case 'fc-status-filter':
          uiState.fcStatusFilter = actionEl.getAttribute('data-status') || 'all';
          uiState.fcIndex = 0;
          rebuildFlashcardDeck();
          renderApp();
          break;

        case 'fc-toggle-shuffle':
          uiState.fcShuffle = !uiState.fcShuffle;
          uiState.fcIndex = 0;
          rebuildFlashcardDeck();
          renderApp();
          break;

        case 'fc-reset-filters':
          uiState.fcModuleFilter = 'all';
          uiState.fcLessonFilter = 'all';
          uiState.fcTagFilter = 'all';
          uiState.fcStatusFilter = 'all';
          uiState.fcIndex = 0;
          rebuildFlashcardDeck();
          renderApp();
          break;

        case 'fc-flip': {
          uiState.fcFlipped = !uiState.fcFlipped;
          var cardEl = document.getElementById('active-flashcard');
          if (cardEl) cardEl.classList.toggle('is-flipped', uiState.fcFlipped);
          break;
        }

        case 'fc-prev':
          if (uiState.fcIndex > 0) {
            uiState.fcIndex -= 1;
            uiState.fcFlipped = false;
            renderApp();
          }
          break;

        case 'fc-next':
          if (uiState.fcIndex < uiState.fcDeckIds.length - 1) {
            uiState.fcIndex += 1;
            uiState.fcFlipped = false;
            renderApp();
          }
          break;

        case 'fc-rate':
          handleFlashcardRate(parseInt(actionEl.getAttribute('data-rating'), 10) || 1);
          break;

        // Practice Quiz actions
        case 'start-practice':
          startConfiguredPracticeSession();
          break;

        case 'practice-pick-option':
          handlePracticeAnswer(parseInt(actionEl.getAttribute('data-opt-index'), 10));
          break;

        case 'practice-prev':
          if (uiState.practiceSession && uiState.practiceSession.currentIndex > 0) {
            uiState.practiceSession.currentIndex -= 1;
            renderApp();
          }
          break;

        case 'practice-next':
          if (uiState.practiceSession && uiState.practiceSession.currentIndex < uiState.practiceSession.items.length - 1) {
            uiState.practiceSession.currentIndex += 1;
            renderApp();
          }
          break;

        case 'practice-jump':
          if (uiState.practiceSession) {
            uiState.practiceSession.currentIndex = parseInt(actionEl.getAttribute('data-qindex'), 10) || 0;
            renderApp();
          }
          break;

        case 'practice-new-config':
          uiState.practiceMode = 'config';
          renderApp();
          break;

        case 'practice-show-summary':
          uiState.practiceMode = 'summary';
          renderApp();
          break;

        case 'practice-back-to-session':
          uiState.practiceMode = 'session';
          renderApp();
          break;

        case 'practice-retry-wrong': {
          if (!uiState.practiceSession) break;
          var missed = uiState.practiceSession.items
            .filter(function (it) { return it.chosenIndex !== null && it.chosenIndex !== it.answerIndex; })
            .map(function (it) { return catalog.questionsById[it.questionId]; })
            .filter(Boolean);
          startPracticeSessionFromQuestions(missed, 'Luyện lại các câu vừa sai', true, uiState.practiceConfig.shuffleOptions);
          break;
        }

        case 'toggle-bookmark': {
          var qId = actionEl.getAttribute('data-qid');
          var added = toggleBookmark(qId);
          showToast(added ? '★ Đã lưu câu hỏi vào mục Đánh dấu.' : 'Đã bỏ đánh dấu sao.', 'success');
          renderApp();
          break;
        }

        case 'graduate-mistake': {
          var gQid = actionEl.getAttribute('data-qid');
          if (removeQuestionFromMistakes(gQid)) {
            showToast('✓ Đã xóa câu hỏi khỏi Ngân hàng câu sai.', 'success');
            renderApp();
          }
          break;
        }

        // Timed Mock Exam actions
        case 'start-exam':
          startMockExam(actionEl.getAttribute('data-preset') || 'standard60');
          break;

        case 'exam-pick-option':
          handleExamSelectOption(parseInt(actionEl.getAttribute('data-opt-index'), 10));
          break;

        case 'exam-toggle-flag':
          if (uiState.examSession && uiState.examMode === 'running') {
            var curItem = uiState.examSession.items[uiState.examSession.currentIndex];
            curItem.flagged = !curItem.flagged;
            renderApp();
          }
          break;

        case 'exam-prev':
          if (uiState.examSession && uiState.examSession.currentIndex > 0) {
            uiState.examSession.currentIndex -= 1;
            renderApp();
          }
          break;

        case 'exam-next':
          if (uiState.examSession && uiState.examSession.currentIndex < uiState.examSession.items.length - 1) {
            uiState.examSession.currentIndex += 1;
            renderApp();
          }
          break;

        case 'exam-jump':
          if (uiState.examSession) {
            uiState.examSession.currentIndex = parseInt(actionEl.getAttribute('data-qindex'), 10) || 0;
            renderApp();
          }
          break;

        case 'exam-submit':
          requestSubmitMockExam();
          break;

        case 'exam-new-lobby':
          stopExamTimer();
          uiState.examMode = 'lobby';
          uiState.examSession = null;
          renderApp();
          break;

        case 'exam-review-filter':
          if (uiState.examSession) {
            uiState.examSession.reviewFilter = actionEl.getAttribute('data-rfilter') || 'all';
            renderApp();
          }
          break;

        case 'exam-retry-missed': {
          if (!uiState.examSession) break;
          var examMissed = uiState.examSession.items
            .filter(function (it) { return it.chosenIndex !== it.answerIndex; })
            .map(function (it) { return catalog.questionsById[it.questionId]; })
            .filter(Boolean);
          startPracticeSessionFromQuestions(examMissed, 'Ôn lại câu sai — ' + uiState.examSession.title, true, true);
          break;
        }

        // Mistake Bank & Bookmarks actions
        case 'mistakes-switch-tab':
          uiState.mistakesTab = actionEl.getAttribute('data-tab') || 'mistakes';
          renderApp();
          break;

        case 'mistakes-toggle-reveal':
          uiState.mistakesRevealAll = !uiState.mistakesRevealAll;
          renderApp();
          break;

        case 'mistakes-clear-streaked': {
          var cleared = 0;
          Object.keys(store.mistakes).forEach(function (k) {
            if (store.mistakes[k] && store.mistakes[k].streakRight > 0) {
              delete store.mistakes[k];
              delete uiState.mistakeTrialAnswers[k];
              cleared++;
            }
          });
          saveStore(store);
          updateHeaderMistakeBadge();
          showToast('Đã xóa ' + cleared + ' câu đã trả lời đúng khỏi Ngân hàng câu sai.', 'success');
          renderApp();
          break;
        }

        case 'mistakes-start-quiz': {
          var qs = getFilteredMistakeOrBookmarkQuestions();
          var quizTitle = uiState.mistakesTab === 'mistakes' ? 'Ôn tập Ngân hàng câu sai' : 'Ôn tập Câu hỏi gắn sao ★';
          startPracticeSessionFromQuestions(qs, quizTitle, true, true);
          break;
        }

        case 'mistake-trial-pick': {
          var mQid = actionEl.getAttribute('data-qid');
          var mOpt = parseInt(actionEl.getAttribute('data-opt-index'), 10);
          var qRef = catalog.questionsById[mQid];
          if (qRef && !isNaN(mOpt)) {
            uiState.mistakeTrialAnswers[mQid] = mOpt;
            recordQuestionAttempt(mQid, mOpt === qRef.answerIndex);
            renderApp();
          }
          break;
        }
      }
    });

    // Delegated form changes inside #app-main
    appMain.addEventListener('change', function (e) {
      var id = e.target.id;
      var val = e.target.value;

      if (id === 'fc-mod-select') {
        uiState.fcModuleFilter = val;
        uiState.fcLessonFilter = 'all';
        uiState.fcTagFilter = 'all';
        uiState.fcIndex = 0;
        uiState.fcNeedsRebuild = true;
        renderApp();
      } else if (id === 'fc-les-select') {
        uiState.fcLessonFilter = val;
        uiState.fcTagFilter = 'all';
        uiState.fcIndex = 0;
        uiState.fcNeedsRebuild = true;
        renderApp();
      } else if (id === 'fc-tag-select') {
        uiState.fcTagFilter = val;
        uiState.fcIndex = 0;
        uiState.fcNeedsRebuild = true;
        renderApp();
      } else if (id === 'prac-mod-select') {
        uiState.practiceConfig.moduleId = val;
        uiState.practiceConfig.lessonId = 'all';
        renderApp();
      } else if (id === 'prac-les-select') {
        uiState.practiceConfig.lessonId = val;
        renderApp();
      } else if (id === 'prac-type-select') {
        uiState.practiceConfig.qType = val;
        renderApp();
      } else if (id === 'prac-diff-select') {
        uiState.practiceConfig.difficulty = val;
        renderApp();
      } else if (id === 'prac-count-select') {
        uiState.practiceConfig.count = val;
        renderApp();
      } else if (id === 'prac-shuffle-q') {
        uiState.practiceConfig.shuffleQuestions = e.target.checked;
      } else if (id === 'prac-shuffle-opt') {
        uiState.practiceConfig.shuffleOptions = e.target.checked;
      } else if (id === 'exam-mod-select') {
        uiState.examModuleChoice = val;
      } else if (id === 'exam-shuffle-opt') {
        uiState.examShuffleOptions = e.target.checked;
      } else if (id === 'mb-mod-select') {
        uiState.mistakesModuleFilter = val;
        uiState.mistakesLessonFilter = 'all';
        renderApp();
      } else if (id === 'mb-les-select') {
        uiState.mistakesLessonFilter = val;
        renderApp();
      }
    });

    // Live sidebar filter input in Study Guide without losing cursor focus
    appMain.addEventListener('input', function (e) {
      if (e.target.id === 'study-sidebar-search') {
        var pos = e.target.selectionStart;
        uiState.studySearchQuery = e.target.value;
        renderApp();
        var nextInput = document.getElementById('study-sidebar-search');
        if (nextInput) {
          nextInput.focus();
          try { nextInput.setSelectionRange(pos, pos); } catch (err) {}
        }
      }
    });

    // Global Keyboard Shortcuts
    document.addEventListener('keydown', function (e) {
      // Cmd/Ctrl + K -> Instant Global Search Modal
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (uiState.searchOpen) closeSearchModal();
        else openSearchModal();
        return;
      }

      // Confirm modal shortcuts
      var confirmEl = document.getElementById('confirm-modal');
      if (confirmEl && !confirmEl.hidden) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeConfirmDialog();
        }
        return;
      }

      // Search modal keyboard navigation
      if (uiState.searchOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeSearchModal();
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (uiState.searchResults.length > 0) {
            uiState.searchActiveIdx = (uiState.searchActiveIdx + 1) % uiState.searchResults.length;
            renderSearchResults();
          }
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (uiState.searchResults.length > 0) {
            uiState.searchActiveIdx = (uiState.searchActiveIdx - 1 + uiState.searchResults.length) % uiState.searchResults.length;
            renderSearchResults();
          }
        } else if (e.key === 'Enter') {
          if (uiState.searchResults[uiState.searchActiveIdx]) {
            e.preventDefault();
            navigateToSearchResult(uiState.searchResults[uiState.searchActiveIdx]);
          }
        }
        return;
      }

      // Ignore view-specific single-key shortcuts when typing in form controls
      var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      // View 3: Flashcards shortcuts
      if (uiState.currentView === 'flashcards' && uiState.fcDeckIds.length > 0) {
        if (e.key === ' ' || (e.key === 'Enter' && tag !== 'button')) {
          e.preventDefault();
          uiState.fcFlipped = !uiState.fcFlipped;
          var fcEl = document.getElementById('active-flashcard');
          if (fcEl) fcEl.classList.toggle('is-flipped', uiState.fcFlipped);
        } else if (e.key === '1' || e.key === '2' || e.key === '3') {
          e.preventDefault();
          handleFlashcardRate(parseInt(e.key, 10));
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          if (uiState.fcIndex > 0) {
            uiState.fcIndex -= 1;
            uiState.fcFlipped = false;
            renderApp();
          }
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          if (uiState.fcIndex < uiState.fcDeckIds.length - 1) {
            uiState.fcIndex += 1;
            uiState.fcFlipped = false;
            renderApp();
          }
        }
        return;
      }

      // View 4: Practice Quiz active session shortcuts
      if (uiState.currentView === 'practice' && uiState.practiceMode === 'session' && uiState.practiceSession) {
        var keyUpper = e.key.toUpperCase();
        var mapIdx = { '1': 0, '2': 1, '3': 2, '4': 3, 'A': 0, 'B': 1, 'C': 2, 'D': 3 };
        if (mapIdx.hasOwnProperty(keyUpper)) {
          e.preventDefault();
          handlePracticeAnswer(mapIdx[keyUpper]);
        } else if (keyUpper === 'S') {
          e.preventDefault();
          var curItem = uiState.practiceSession.items[uiState.practiceSession.currentIndex];
          if (curItem) {
            var bm = toggleBookmark(curItem.questionId);
            showToast(bm ? '★ Đã lưu câu hỏi.' : 'Đã bỏ đánh dấu sao.', 'success');
            renderApp();
          }
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          if (uiState.practiceSession.currentIndex > 0) {
            uiState.practiceSession.currentIndex -= 1;
            renderApp();
          }
        } else if (e.key === 'ArrowRight' || (e.key === 'Enter' && tag !== 'button' && uiState.practiceSession.items[uiState.practiceSession.currentIndex] && uiState.practiceSession.items[uiState.practiceSession.currentIndex].chosenIndex !== null)) {
          e.preventDefault();
          if (uiState.practiceSession.currentIndex < uiState.practiceSession.items.length - 1) {
            uiState.practiceSession.currentIndex += 1;
            renderApp();
          } else if (e.key === 'Enter') {
            uiState.practiceMode = 'summary';
            renderApp();
          }
        }
        return;
      }

      // View 5: Timed Mock Exam active shortcuts
      if (uiState.currentView === 'exam' && uiState.examMode === 'running' && uiState.examSession) {
        var kUp = e.key.toUpperCase();
        var examOptMap = { '1': 0, '2': 1, '3': 2, '4': 3, 'A': 0, 'B': 1, 'C': 2, 'D': 3 };
        if (examOptMap.hasOwnProperty(kUp)) {
          e.preventDefault();
          handleExamSelectOption(examOptMap[kUp]);
        } else if (kUp === 'F') {
          e.preventDefault();
          var exItem = uiState.examSession.items[uiState.examSession.currentIndex];
          if (exItem) {
            exItem.flagged = !exItem.flagged;
            renderApp();
          }
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          if (uiState.examSession.currentIndex > 0) {
            uiState.examSession.currentIndex -= 1;
            renderApp();
          }
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          if (uiState.examSession.currentIndex < uiState.examSession.items.length - 1) {
            uiState.examSession.currentIndex += 1;
            renderApp();
          }
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     20. Public API Export & Bootstrap
     ------------------------------------------------------------------------ */
  if (typeof window !== 'undefined') {
    window.YCS4App = {
      escapeHtml: escapeHtml,
      normalizeVi: normalizeVi,
      stripOptionPrefixes: stripOptionPrefixes,
      normalizeModules: normalizeModules,
      buildQuizItem: buildQuizItem,
      buildStratifiedExam: buildStratifiedExam,
      searchIndexQuery: searchIndexQuery,
      sanitizeStoreObject: sanitizeStoreObject,
      getCatalog: function () { return catalog; },
      getStore: function () { return store; },
      reloadCatalog: function () {
        catalog = normalizeModules(window.YCS4_MODULES || []);
        if (!uiState.activeLessonId && catalog.allLessons[0]) {
          uiState.activeLessonId = catalog.allLessons[0].id;
        }
        uiState.fcNeedsRebuild = true;
        renderApp();
      }
    };
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        bindDomEvents();
        renderApp();
      });
    } else {
      bindDomEvents();
      renderApp();
    }
  }
})();
