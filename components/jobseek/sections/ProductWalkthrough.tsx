import type { Locale } from '@/lib/i18n';

export function ProductWalkthrough({ locale }: { locale: Locale }) {
  const id = locale === 'id';
  const t = (a: string, b: string) => id ? a : b;
  return (
    <section className="lab pad" id="walkthrough" data-practice-demo="true">
      <div className="chapter"><span>04</span><span>{t('SIMULASI INTERAKTIF', 'INTERACTIVE SIMULATION')}</span><i /></div>
      <div className="lab-heading">
        <h2>{t('Jangan cuma lihat.', 'Go beyond the preview.')}<br/><span className="blue">{t('Coba sendiri.', 'Try it yourself.')}</span></h2>
        <div><p>{t('Mulai dari pengalamanmu, analisis lowongan, lalu latihan menjawab pertanyaan interview dalam satu sesi.', 'Start with your experience, explore a vacancy, then practise answering interview questions in one session.')}</p><span className="tiny">{t('DEMO LOKAL / TANPA LOGIN', 'LOCAL DEMO / NO SIGN-IN')}</span></div>
      </div>
      <PracticeLab locale={locale} />
    </section>
  );
}

/** Layar Practice Lab saja, tanpa judul halamannya. Dipakai juga di halaman produk JobSeek Studio. */
export function PracticeLab({ locale }: { locale: Locale }) {
  const id = locale === 'id';
  const t = (a: string, b: string) => id ? a : b;
  const steps = ['CV Analysis', 'Vacancy Analysis', 'Possible Questions', 'Mock Interview', 'Answer Refinement'];
  return (
  <div className="practice-shell">
    <div className="practice-bar"><div><span className="practice-dot" aria-hidden="true"/><strong>JobSeek Studio</strong><small>{t('Practice Lab', 'Practice Lab')}</small></div><span className="practice-live">{t('DEMO INTERAKTIF', 'INTERACTIVE DEMO')}</span></div>
    <div className="practice-notice">{t('Demo ini menggunakan aturan analisis teks dan bank pertanyaan, bukan AI generatif. Teks latihan diproses di browser, tidak dikirim oleh demo ke server dan tidak disimpan. Gunakan contoh fiktif atau teks tanpa data pribadi.', 'This demo uses text-analysis rules and a question bank, not generative AI. Practice text is processed in your browser, not sent to a server by the demo or stored. Use fictional samples or text without personal details.')}</div>
    <div className="practice-config">
      <label>{t('Posisi target', 'Target role')}<select id="practice-role" defaultValue="marketing"><option value="marketing">Marketing / Business Development</option><option value="operations">Operations / Supply Chain</option><option value="analyst">Business / Data Analyst</option><option value="graduate">{t('Fresh Graduate / Entry Level', 'Fresh Graduate / Entry Level')}</option></select></label>
      <label>{t('Tahap interview', 'Interview stage')}<select id="practice-stage" defaultValue="hr"><option value="hr">HR / Recruiter</option><option value="user">{t('User / Hiring Manager', 'Hiring Manager')}</option><option value="director">{t('Director / Leadership', 'Director / Leadership')}</option></select></label>
      <button type="button" className="practice-button secondary" data-practice="reset">{t('Reset sesi', 'Reset session')}</button>
    </div>
    <div className="practice-workspace">
      <div className="demo-tabs practice-tabs" role="tablist" aria-label={t('Tahapan simulasi', 'Simulation steps')}>
        {steps.map((step,i)=><button type="button" className="demo-tab" key={step} id={`tab-${i}`} aria-controls={`panel-${i}`} aria-selected={i===0} role="tab" tabIndex={i===0?0:-1}><small>{String(i+1).padStart(2,'0')}</small>{step}</button>)}
      </div>
      <div className="practice-panels">
        <div className="demo-body practice-panel" id="panel-0" role="tabpanel" aria-labelledby="tab-0">
          <div className="practice-kicker">01 / CV INTELLIGENCE</div><h3>{t('Mulai dari pengalamanmu.', 'Start with your experience.')}</h3><p>{t('Masukkan ringkasan CV atau pengalaman kerja. Cek bukti keterampilan, kata kerja aksi, dan capaian terukur.', 'Enter a CV summary or work experience. Check skill evidence, action verbs and measurable achievements.')}</p>
          <label htmlFor="practice-cv">{t('Ringkasan CV / pengalaman', 'CV summary / experience')}</label><textarea id="practice-cv" rows={5} maxLength={4000} placeholder={t('Contoh: Saya mengelola kampanye pemasaran dan meningkatkan konversi...', 'Example: I managed marketing campaigns and improved conversion...')}/>
          <div className="practice-actions"><button type="button" className="practice-button secondary" data-practice="sample-cv">{t('Isi CV contoh', 'Load sample CV')}</button><button type="button" className="practice-button" data-practice="cv">{t('Analisis pengalaman', 'Analyse experience')}</button></div>
          <div className="practice-result" id="practice-cv-result" aria-live="polite" hidden/><button className="practice-text-button" type="button" data-practice="go-1">{t('Lanjut ke analisis lowongan →', 'Continue to vacancy analysis →')}</button>
        </div>
        <div className="demo-body practice-panel" id="panel-1" role="tabpanel" aria-labelledby="tab-1" hidden>
          <div className="practice-kicker">02 / VACANCY INTELLIGENCE</div><h3>{t('Bandingkan dengan lowongan.', 'Compare with a vacancy.')}</h3><p>{t('Masukkan deskripsi lowongan. Demo akan mencocokkan istilah keterampilan yang terdeteksi dengan ringkasan CV.', 'Enter a job description. The demo compares detected skill terms with your CV summary.')}</p>
          <label htmlFor="practice-jd">{t('Deskripsi lowongan', 'Job description')}</label><textarea id="practice-jd" rows={5} maxLength={4000} placeholder={t('Tempel persyaratan atau tanggung jawab posisi...', 'Paste role requirements or responsibilities...')}/>
          <div className="practice-actions"><button type="button" className="practice-button secondary" data-practice="sample-jd">{t('Isi lowongan contoh', 'Load sample vacancy')}</button><button type="button" className="practice-button" data-practice="match">{t('Cocokkan dengan CV', 'Compare with CV')}</button></div>
          <div className="practice-result" id="practice-match-result" aria-live="polite" hidden/><button className="practice-text-button" type="button" data-practice="go-2">{t('Lanjut ke pertanyaan interview →', 'Continue to interview questions →')}</button>
        </div>
        <div className="demo-body practice-panel" id="panel-2" role="tabpanel" aria-labelledby="tab-2" hidden>
          <div className="practice-kicker">03 / INTERVIEW PREPARATION</div><h3>{t('Apa yang mungkin ditanyakan?', 'What might they ask?')}</h3><p>{t('Buat tiga pertanyaan latihan berdasarkan posisi, tahap interview, dan skill gap yang terdeteksi (jika ada).', 'Build three practice questions using your role, interview stage and detected skill gaps (if available).')}</p>
          <div className="practice-actions"><button type="button" className="practice-button" data-practice="questions">{t('Susun pertanyaan', 'Build questions')}</button></div><div className="practice-result" id="practice-question-result" aria-live="polite" hidden/><button type="button" className="practice-button secondary" data-practice="start">{t('Mulai mock interview', 'Start mock interview')}</button>
        </div>
        <div className="demo-body practice-panel" id="panel-3" role="tabpanel" aria-labelledby="tab-3" hidden>
          <div className="practice-kicker">04 / MOCK INTERVIEW</div><h3>{t('Latihan interview sekarang.', 'Practise your interview now.')}</h3><p>{t('Jawab satu pertanyaan setiap kali dan dapatkan feedback langsung berdasarkan indikator teks.', 'Answer one question at a time and get instant feedback based on text indicators.')}</p>
          <div className="practice-interviewer"><span className="practice-avatar" aria-hidden="true">JS</span><div><small id="practice-progress">{t('Pertanyaan 1 / 3', 'Question 1 / 3')}</small><strong id="practice-question">{t('Pilih Mulai sesi untuk memulai latihan.', 'Select Start session to begin.')}</strong></div></div>
          <div className="practice-actions"><button type="button" className="practice-button secondary" data-practice="start">{t('Mulai sesi baru', 'Start new session')}</button></div>
          <label htmlFor="practice-answer">{t('Jawaban kamu', 'Your answer')}</label><textarea id="practice-answer" rows={5} maxLength={3000} placeholder={t('Jelaskan konteks, kontribusi, dan hasil pekerjaanmu...', 'Explain the context, your contribution and the outcome...')}/>
          <div className="practice-actions"><button type="button" className="practice-button" data-practice="answer">{t('Evaluasi jawaban', 'Evaluate answer')}</button><button type="button" className="practice-button secondary" data-practice="next" disabled>{t('Pertanyaan berikutnya', 'Next question')}</button></div>
          <div className="practice-result" id="practice-answer-result" aria-live="polite" hidden/><button type="button" className="practice-text-button" data-practice="refine">{t('Perbaiki jawaban ini →', 'Refine this answer →')}</button>
        </div>
        <div className="demo-body practice-panel" id="panel-4" role="tabpanel" aria-labelledby="tab-4" hidden>
          <div className="practice-kicker">05 / ANSWER REFINEMENT</div><h3>{t('Susun jawaban dengan STAR.', 'Structure your answer with STAR.')}</h3><p>{t('Pecah jawaban menjadi empat bagian. Draft menggunakan fakta yang kamu tulis sendiri, tanpa mengarang capaian.', 'Break your answer into four parts. The draft uses only facts you supply, without inventing achievements.')}</p>
          <div id="practice-original" className="practice-original" hidden><strong>{t('Jawaban awal', 'Original answer')}</strong><p id="practice-original-text"/></div>
          <div className="practice-star-grid">{[['s','Situation',t('Apa situasi atau konteksnya?', 'What was the situation?')],['t','Task',t('Apa tanggung jawab atau targetmu?', 'What was your responsibility or goal?')],['a','Action',t('Apa tindakan yang kamu lakukan?', 'What actions did you take?')],['r','Result',t('Apa hasilnya? Gunakan angka jika faktual.', 'What was the outcome? Use numbers if factual.')]].map(([key,name,desc])=><label key={key}><span>{name}</span><textarea id={`practice-star-${key}`} rows={3} maxLength={1000} placeholder={desc}/></label>)}</div>
          <div className="practice-actions"><button type="button" className="practice-button" data-practice="compose">{t('Susun draft jawaban', 'Build answer draft')}</button></div><div className="practice-result" id="practice-refinement-result" aria-live="polite" hidden/><label htmlFor="practice-draft" id="practice-draft-label" hidden>{t('Draft yang bisa diedit dan disalin', 'Editable, copyable draft')}</label><textarea id="practice-draft" rows={7} maxLength={4500} hidden/><button type="button" className="practice-button secondary" data-practice="copy" hidden>{t('Salin draft', 'Copy draft')}</button><div className="practice-status" id="practice-copy-status" role="status"/>
        </div>
      </div>
    </div>
    <div className="practice-foot"><span>{t('Latihan mandiri • Feedback indikatif, bukan penilaian rekrutmen', 'Self-guided practice • Indicative feedback, not a hiring assessment')}</span><span>01–05 / PRACTICE LAB</span></div>
  </div>
  );
}
