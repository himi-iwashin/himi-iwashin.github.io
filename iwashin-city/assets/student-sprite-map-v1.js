/* 学生の論理ロール名と既存PNGファイル名を接続する */
(()=>{
  'use strict';
  if (window.__iwashinStudentSpriteMapV1) return;
  if (typeof get !== 'function') return;

  const originalGet = get;
  const spriteFiles = {
    student_high_boy: 'student_himi_high_boy',
    student_high_girl: 'student_himi_high_girl'
  };

  get = function (name, ext = 'png') {
    const file = spriteFiles[name];
    return originalGet(file && ext === 'png' ? file : name, ext);
  };

  window.__iwashinStudentSpriteMapV1 = true;
})();
