import { useState, useEffect, CSSProperties } from 'react';
import { supabase } from './lib/supabase';

// ─── Tipos ────────────────────────────────────────────────────────────────────

interface PatientData {
  id: string;
  full_name: string;
  dni: string | null;
  phone: string | null;
  birth_date: string | null;
  sex: string | null;
  email: string | null;
  profession: string | null;
  address: string | null;
  city: string | null;
  // intake
  motivo_consulta: string | null;
  toma_medicamentos: boolean | null;
  medicamentos_detalle: string | null;
  tiene_alergias: boolean | null;
  alergias_detalle: string | null;
  problemas_salud: string | null;
  tiene_diabetes: boolean | null;
  tiene_epilepsia: boolean | null;
  tiene_cancer: boolean | null;
  tiene_marcapasos: boolean | null;
  tiene_embarazo: boolean | null;
  tiene_asma: boolean | null;
  tiene_cardiopatia: boolean | null;
  intestino_regulado: boolean | null;
  carbon_activado: boolean | null;
  curcuma: boolean | null;
  shots_limon: boolean | null;
  enjuague_vinagre: boolean | null;
  bebidas_alcoholicas: boolean | null;
  energetico: boolean | null;
  cafeteria: boolean | null;
  cigarrillo: boolean | null;
  vape: boolean | null;
  marihuana: boolean | null;
  bicarbonato: boolean | null;
  palillo: boolean | null;
  enjuague_sal: boolean | null;
  diente_sensible: boolean | null;
  dolor_dientes: boolean | null;
  arde_lengua: boolean | null;
  dolor_mejilla: boolean | null;
  dolor_articulacion: boolean | null;
  mal_aliento: boolean | null;
  diente_flojo: boolean | null;
  diente_roto: boolean | null;
  boca_seca: boolean | null;
  dientes_amarillos: boolean | null;
  usa_hilo_dental: boolean | null;
  usa_enjuague_bucal: boolean | null;
  enjuague_frecuencia: string | null;
  cepillo_interdental: boolean | null;
  rechinar_dientes: boolean | null;
  muerde_mejillas: boolean | null;
  cepilla_lengua: boolean | null;
  pasta_dientes: string | null;
  tipo_cepillo: string | null;
}

type FormState = Omit<PatientData, 'id'>;

// ─── Estilos base ─────────────────────────────────────────────────────────────

const S = {
  page: {
    minHeight: '100vh', background: '#f9fafb',
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    padding: '0 0 60px',
  } as CSSProperties,
  header: {
    width: '100%', background: '#fff',
    borderBottom: '1px solid #f3f4f6',
    padding: '18px 24px', marginBottom: 24,
  } as CSSProperties,
  card: {
    width: '100%', maxWidth: 520,
    background: '#fff', borderRadius: 20,
    border: '1px solid #f3f4f6',
    padding: '24px 24px',
    boxShadow: '0 4px 24px rgba(0,0,0,0.05)',
  } as CSSProperties,
  section: { marginBottom: 28 } as CSSProperties,
  sectionTitle: {
    fontSize: 11, fontWeight: 800, color: '#9ca3af',
    textTransform: 'uppercase' as const, letterSpacing: 0.8,
    marginBottom: 14,
  } as CSSProperties,
  label: { fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 4, display: 'block' } as CSSProperties,
  input: {
    width: '100%', border: '1.5px solid #e5e7eb',
    borderRadius: 12, padding: '10px 14px',
    fontSize: 14, color: '#111827', outline: 'none',
    transition: 'border-color 0.15s',
    background: '#fff',
  } as CSSProperties,
  select: {
    width: '100%', border: '1.5px solid #e5e7eb',
    borderRadius: 12, padding: '10px 14px',
    fontSize: 14, color: '#111827', outline: 'none',
    background: '#fff', appearance: 'none' as const,
  } as CSSProperties,
  row: { display: 'flex', gap: 12, marginBottom: 16 } as CSSProperties,
  field: { flex: 1, marginBottom: 0 } as CSSProperties,
  fieldFull: { width: '100%', marginBottom: 16 } as CSSProperties,
  btnPrimary: {
    width: '100%', padding: '14px',
    background: '#111827', color: '#fff',
    border: 'none', borderRadius: 14,
    fontSize: 15, fontWeight: 700, cursor: 'pointer',
    marginTop: 8,
  } as CSSProperties,
  btnSecondary: {
    background: 'none', border: 'none',
    color: '#6b7280', fontSize: 14,
    cursor: 'pointer', padding: '10px 0',
    fontWeight: 600,
  } as CSSProperties,
  checkRow: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '10px 14px', borderRadius: 12,
    border: '1.5px solid #e5e7eb', marginBottom: 8,
    background: '#fff',
  } as CSSProperties,
  checkLabel: { fontSize: 14, color: '#374151', fontWeight: 500 } as CSSProperties,
  toggle: {
    width: 44, height: 26, borderRadius: 13,
    border: 'none', cursor: 'pointer',
    position: 'relative' as const, flexShrink: 0,
    transition: 'background 0.2s',
  } as CSSProperties,
  progressBar: {
    width: '100%', maxWidth: 520,
    display: 'flex', gap: 6, padding: '0 24px', marginBottom: 20,
  } as CSSProperties,
  progressStep: {
    flex: 1, height: 4, borderRadius: 4,
  } as CSSProperties,
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      style={{
        ...S.toggle,
        background: value ? '#059669' : '#d1d5db',
      }}
      aria-checked={value}
      role="switch"
    >
      <span style={{
        position: 'absolute', top: 3,
        left: value ? 21 : 3,
        width: 20, height: 20, borderRadius: '50%',
        background: '#fff', transition: 'left 0.2s',
        boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
      }} />
    </button>
  );
}

function CheckRow({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div style={{ ...S.checkRow, borderColor: value ? '#a7f3d0' : '#e5e7eb', background: value ? '#f0fdf4' : '#fff' }}>
      <span style={S.checkLabel}>{label}</span>
      <Toggle value={value} onChange={onChange} />
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={S.fieldFull}>
      <label style={S.label}>{label}</label>
      {children}
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const token = new URLSearchParams(window.location.search).get('t');

  const [loading, setLoading]   = useState(true);
  const [patient, setPatient]   = useState<PatientData | null>(null);
  const [error, setError]       = useState<string | null>(null);
  const [step, setStep]         = useState(1);
  const [saving, setSaving]     = useState(false);
  const [done, setDone]         = useState(false);
  const [form, setForm]         = useState<FormState | null>(null);

  useEffect(() => {
    if (!token) { setError('Link inválido. Pide un nuevo link a tu clínica.'); setLoading(false); return; }

    supabase.rpc('get_patient_by_registration_token', { p_token: token })
      .then(({ data, error: err }) => {
        if (err || !data || data.length === 0) {
          setError('No encontramos tu registro. El link puede haber expirado.');
        } else {
          const p = data[0] as PatientData;
          setPatient(p);
          setForm({
            full_name:            p.full_name       ?? '',
            dni:                  p.dni             ?? '',
            phone:                p.phone           ?? '',
            birth_date:           p.birth_date      ?? '',
            sex:                  p.sex             ?? '',
            email:                p.email           ?? '',
            profession:           p.profession      ?? '',
            address:              p.address         ?? '',
            city:                 p.city            ?? '',
            motivo_consulta:      p.motivo_consulta ?? '',
            toma_medicamentos:    p.toma_medicamentos    ?? false,
            medicamentos_detalle: p.medicamentos_detalle ?? '',
            tiene_alergias:       p.tiene_alergias       ?? false,
            alergias_detalle:     p.alergias_detalle     ?? '',
            problemas_salud:      p.problemas_salud      ?? '',
            tiene_diabetes:       p.tiene_diabetes       ?? false,
            tiene_epilepsia:      p.tiene_epilepsia      ?? false,
            tiene_cancer:         p.tiene_cancer         ?? false,
            tiene_marcapasos:     p.tiene_marcapasos     ?? false,
            tiene_embarazo:       p.tiene_embarazo       ?? false,
            tiene_asma:           p.tiene_asma           ?? false,
            tiene_cardiopatia:    p.tiene_cardiopatia    ?? false,
            intestino_regulado:   p.intestino_regulado   ?? false,
            carbon_activado:      p.carbon_activado      ?? false,
            curcuma:              p.curcuma              ?? false,
            shots_limon:          p.shots_limon          ?? false,
            enjuague_vinagre:     p.enjuague_vinagre     ?? false,
            bebidas_alcoholicas:  p.bebidas_alcoholicas  ?? false,
            energetico:           p.energetico           ?? false,
            cafeteria:            p.cafeteria            ?? false,
            cigarrillo:           p.cigarrillo           ?? false,
            vape:                 p.vape                 ?? false,
            marihuana:            p.marihuana            ?? false,
            bicarbonato:          p.bicarbonato          ?? false,
            palillo:              p.palillo              ?? false,
            enjuague_sal:         p.enjuague_sal         ?? false,
            diente_sensible:      p.diente_sensible      ?? false,
            dolor_dientes:        p.dolor_dientes        ?? false,
            arde_lengua:          p.arde_lengua          ?? false,
            dolor_mejilla:        p.dolor_mejilla        ?? false,
            dolor_articulacion:   p.dolor_articulacion   ?? false,
            mal_aliento:          p.mal_aliento          ?? false,
            diente_flojo:         p.diente_flojo         ?? false,
            diente_roto:          p.diente_roto          ?? false,
            boca_seca:            p.boca_seca            ?? false,
            dientes_amarillos:    p.dientes_amarillos    ?? false,
            usa_hilo_dental:      p.usa_hilo_dental      ?? false,
            usa_enjuague_bucal:   p.usa_enjuague_bucal   ?? false,
            enjuague_frecuencia:  p.enjuague_frecuencia  ?? '',
            cepillo_interdental:  p.cepillo_interdental  ?? false,
            rechinar_dientes:     p.rechinar_dientes     ?? false,
            muerde_mejillas:      p.muerde_mejillas      ?? false,
            cepilla_lengua:       p.cepilla_lengua       ?? false,
            pasta_dientes:        p.pasta_dientes        ?? '',
            tipo_cepillo:         p.tipo_cepillo         ?? '',
          });
        }
        setLoading(false);
      });
  }, [token]);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm(prev => prev ? { ...prev, [key]: value } : prev);
  }

  async function handleSubmit() {
    if (!form || !token) return;
    setSaving(true);
    const { error: err } = await supabase.rpc('submit_patient_registration', {
      p_token:                token,
      p_full_name:            form.full_name            ?? '',
      p_dni:                  form.dni                  ?? '',
      p_phone:                form.phone                ?? '',
      p_birth_date:           form.birth_date           ?? '',
      p_sex:                  form.sex                  ?? '',
      p_email:                form.email                ?? '',
      p_profession:           form.profession           ?? '',
      p_address:              form.address              ?? '',
      p_city:                 form.city                 ?? '',
      p_motivo_consulta:      form.motivo_consulta      ?? '',
      p_toma_medicamentos:    form.toma_medicamentos    ?? false,
      p_medicamentos_detalle: form.medicamentos_detalle ?? '',
      p_tiene_alergias:       form.tiene_alergias       ?? false,
      p_alergias_detalle:     form.alergias_detalle     ?? '',
      p_problemas_salud:      form.problemas_salud      ?? '',
      p_tiene_diabetes:       form.tiene_diabetes       ?? false,
      p_tiene_epilepsia:      form.tiene_epilepsia      ?? false,
      p_tiene_cancer:         form.tiene_cancer         ?? false,
      p_tiene_marcapasos:     form.tiene_marcapasos     ?? false,
      p_tiene_embarazo:       form.tiene_embarazo       ?? false,
      p_tiene_asma:           form.tiene_asma           ?? false,
      p_tiene_cardiopatia:    form.tiene_cardiopatia    ?? false,
      p_intestino_regulado:   form.intestino_regulado   ?? false,
      p_carbon_activado:      form.carbon_activado      ?? false,
      p_curcuma:              form.curcuma              ?? false,
      p_shots_limon:          form.shots_limon          ?? false,
      p_enjuague_vinagre:     form.enjuague_vinagre     ?? false,
      p_bebidas_alcoholicas:  form.bebidas_alcoholicas  ?? false,
      p_energetico:           form.energetico           ?? false,
      p_cafeteria:            form.cafeteria            ?? false,
      p_cigarrillo:           form.cigarrillo           ?? false,
      p_vape:                 form.vape                 ?? false,
      p_marihuana:            form.marihuana            ?? false,
      p_bicarbonato:          form.bicarbonato          ?? false,
      p_palillo:              form.palillo              ?? false,
      p_enjuague_sal:         form.enjuague_sal         ?? false,
      p_diente_sensible:      form.diente_sensible      ?? false,
      p_dolor_dientes:        form.dolor_dientes        ?? false,
      p_arde_lengua:          form.arde_lengua          ?? false,
      p_dolor_mejilla:        form.dolor_mejilla        ?? false,
      p_dolor_articulacion:   form.dolor_articulacion   ?? false,
      p_mal_aliento:          form.mal_aliento          ?? false,
      p_diente_flojo:         form.diente_flojo         ?? false,
      p_diente_roto:          form.diente_roto          ?? false,
      p_boca_seca:            form.boca_seca            ?? false,
      p_dientes_amarillos:    form.dientes_amarillos    ?? false,
      p_usa_hilo_dental:      form.usa_hilo_dental      ?? false,
      p_usa_enjuague_bucal:   form.usa_enjuague_bucal   ?? false,
      p_enjuague_frecuencia:  form.enjuague_frecuencia  ?? '',
      p_cepillo_interdental:  form.cepillo_interdental  ?? false,
      p_rechinar_dientes:     form.rechinar_dientes     ?? false,
      p_muerde_mejillas:      form.muerde_mejillas      ?? false,
      p_cepilla_lengua:       form.cepilla_lengua       ?? false,
      p_pasta_dientes:        form.pasta_dientes        ?? '',
      p_tipo_cepillo:         form.tipo_cepillo         ?? '',
    });
    setSaving(false);
    if (err) { alert('Ocurrió un error al guardar. Inténtalo de nuevo.'); return; }
    setDone(true);
  }

  // ── Loading ──
  if (loading) return (
    <div style={{ ...S.page, justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ width: 40, height: 40, border: '3px solid #e5e7eb', borderTopColor: '#111827', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  // ── Error ──
  if (error) return (
    <div style={{ ...S.page, justifyContent: 'center', padding: 32 }}>
      <div style={{ textAlign: 'center', maxWidth: 360 }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>⚠️</div>
        <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8 }}>Link inválido</h2>
        <p style={{ fontSize: 14, color: '#6b7280' }}>{error}</p>
      </div>
    </div>
  );

  // ── Éxito ──
  if (done) return (
    <div style={{ ...S.page, justifyContent: 'center', padding: 32 }}>
      <div style={{ textAlign: 'center', maxWidth: 360 }}>
        <div style={{ fontSize: 64, marginBottom: 20 }}>✅</div>
        <h2 style={{ fontSize: 22, fontWeight: 900, marginBottom: 10 }}>¡Listo, {form?.full_name?.split(' ')[0]}!</h2>
        <p style={{ fontSize: 15, color: '#6b7280', lineHeight: 1.6 }}>
          Tu información fue enviada correctamente. Tu doctor ya puede verla en el sistema.
        </p>
        <div style={{ marginTop: 24, padding: '14px 20px', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 14, fontSize: 13, color: '#166534' }}>
          Puedes cerrar esta página.
        </div>
      </div>
    </div>
  );

  if (!form) return null;

  // ── Formulario ──
  return (
    <div style={S.page}>
      {/* Header */}
      <div style={S.header}>
        <div style={{ maxWidth: 520, margin: '0 auto' }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 0.5 }}>Clínica Dental</p>
          <h1 style={{ fontSize: 18, fontWeight: 900, marginTop: 2 }}>Ficha de registro</h1>
          <p style={{ fontSize: 13, color: '#6b7280', marginTop: 2 }}>Hola, <strong>{patient?.full_name}</strong> — completa tus datos</p>
        </div>
      </div>

      {/* Progress */}
      <div style={S.progressBar}>
        {[1, 2, 3].map(s => (
          <div key={s} style={{ ...S.progressStep, background: s <= step ? '#111827' : '#e5e7eb' }} />
        ))}
      </div>

      <div style={{ width: '100%', maxWidth: 520, padding: '0 16px' }}>
        <div style={S.card}>

          {/* ── PASO 1: Datos personales ── */}
          {step === 1 && (
            <>
              <h2 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>Datos personales</h2>
              <p style={{ fontSize: 13, color: '#9ca3af', marginBottom: 24 }}>Paso 1 de 3</p>

              <Field label="Nombre completo *">
                <input style={S.input} value={form.full_name ?? ''} onChange={e => set('full_name', e.target.value)} placeholder="Tu nombre completo" />
              </Field>

              <div style={S.row}>
                <div style={S.field}>
                  <label style={S.label}>DNI / Documento</label>
                  <input style={S.input} value={form.dni ?? ''} onChange={e => set('dni', e.target.value)} placeholder="12345678" />
                </div>
                <div style={S.field}>
                  <label style={S.label}>Teléfono *</label>
                  <input style={S.input} value={form.phone ?? ''} onChange={e => set('phone', e.target.value)} placeholder="999 888 777" inputMode="tel" />
                </div>
              </div>

              <div style={S.row}>
                <div style={S.field}>
                  <label style={S.label}>Fecha de nacimiento</label>
                  <input style={S.input} type="date" value={form.birth_date ?? ''} onChange={e => set('birth_date', e.target.value)} />
                </div>
                <div style={S.field}>
                  <label style={S.label}>Sexo</label>
                  <select style={S.select} value={form.sex ?? ''} onChange={e => set('sex', e.target.value)}>
                    <option value="">— Seleccionar —</option>
                    <option value="M">Masculino</option>
                    <option value="F">Femenino</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
              </div>

              <Field label="Correo electrónico">
                <input style={S.input} type="email" value={form.email ?? ''} onChange={e => set('email', e.target.value)} placeholder="tu@email.com" />
              </Field>

              <div style={S.row}>
                <div style={S.field}>
                  <label style={S.label}>Profesión</label>
                  <input style={S.input} value={form.profession ?? ''} onChange={e => set('profession', e.target.value)} placeholder="Ocupación" />
                </div>
                <div style={S.field}>
                  <label style={S.label}>Ciudad</label>
                  <input style={S.input} value={form.city ?? ''} onChange={e => set('city', e.target.value)} placeholder="Lima" />
                </div>
              </div>

              <Field label="Dirección">
                <input style={S.input} value={form.address ?? ''} onChange={e => set('address', e.target.value)} placeholder="Av. ejemplo 123" />
              </Field>

              <button
                style={{ ...S.btnPrimary, opacity: !form.full_name?.trim() || !form.phone?.trim() ? 0.5 : 1 }}
                onClick={() => setStep(2)}
                disabled={!form.full_name?.trim() || !form.phone?.trim()}
              >
                Continuar →
              </button>
            </>
          )}

          {/* ── PASO 2: Historia médica ── */}
          {step === 2 && (
            <>
              <h2 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>Historia médica</h2>
              <p style={{ fontSize: 13, color: '#9ca3af', marginBottom: 24 }}>Paso 2 de 3 — toda la información es confidencial</p>

              <div style={S.section}>
                <p style={S.sectionTitle}>Motivo de consulta</p>
                <textarea
                  style={{ ...S.input, minHeight: 80, resize: 'vertical' }}
                  value={form.motivo_consulta ?? ''}
                  onChange={e => set('motivo_consulta', e.target.value)}
                  placeholder="¿Qué te trae a la clínica?"
                />
              </div>

              <div style={S.section}>
                <p style={S.sectionTitle}>Medicamentos y alergias</p>
                <CheckRow label="¿Tomas medicamentos?" value={!!form.toma_medicamentos} onChange={v => set('toma_medicamentos', v)} />
                {form.toma_medicamentos && (
                  <div style={{ marginTop: 8, marginBottom: 8 }}>
                    <input style={S.input} value={form.medicamentos_detalle ?? ''} onChange={e => set('medicamentos_detalle', e.target.value)} placeholder="¿Cuáles medicamentos?" />
                  </div>
                )}
                <CheckRow label="¿Tienes alergias?" value={!!form.tiene_alergias} onChange={v => set('tiene_alergias', v)} />
                {form.tiene_alergias && (
                  <div style={{ marginTop: 8, marginBottom: 8 }}>
                    <input style={S.input} value={form.alergias_detalle ?? ''} onChange={e => set('alergias_detalle', e.target.value)} placeholder="¿A qué eres alérgico?" />
                  </div>
                )}
              </div>

              <div style={S.section}>
                <p style={S.sectionTitle}>Condiciones de salud</p>
                {([
                  ['tiene_diabetes',    'Diabetes'],
                  ['tiene_epilepsia',   'Epilepsia'],
                  ['tiene_cancer',      'Cáncer'],
                  ['tiene_marcapasos',  'Marcapasos'],
                  ['tiene_embarazo',    'Embarazo'],
                  ['tiene_asma',        'Asma'],
                  ['tiene_cardiopatia', 'Cardiopatía'],
                  ['intestino_regulado','Intestino regulado'],
                ] as [keyof FormState, string][]).map(([key, label]) => (
                  <CheckRow key={key} label={label} value={!!form[key]} onChange={v => set(key, v as never)} />
                ))}
                <div style={{ marginTop: 12 }}>
                  <label style={S.label}>Otros problemas de salud</label>
                  <input style={S.input} value={form.problemas_salud ?? ''} onChange={e => set('problemas_salud', e.target.value)} placeholder="Describe otros problemas de salud relevantes" />
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <button style={{ ...S.btnSecondary, flex: '0 0 auto' }} onClick={() => setStep(1)}>← Atrás</button>
                <button style={{ ...S.btnPrimary, flex: 1, marginTop: 0 }} onClick={() => setStep(3)}>Continuar →</button>
              </div>
            </>
          )}

          {/* ── PASO 3: Hábitos dentales ── */}
          {step === 3 && (
            <>
              <h2 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>Hábitos dentales</h2>
              <p style={{ fontSize: 13, color: '#9ca3af', marginBottom: 24 }}>Paso 3 de 3</p>

              <div style={S.section}>
                <p style={S.sectionTitle}>Condición bucal actual</p>
                {([
                  ['diente_sensible',    'Dientes sensibles'],
                  ['dolor_dientes',      'Dolor en dientes o muelas'],
                  ['arde_lengua',        'Ardor en lengua o encías'],
                  ['dolor_mejilla',      'Dolor en mejillas'],
                  ['dolor_articulacion', 'Dolor en la articulación mandibular'],
                  ['mal_aliento',        'Mal aliento frecuente'],
                  ['diente_flojo',       'Diente o muela floja'],
                  ['diente_roto',        'Diente roto o fracturado'],
                  ['boca_seca',          'Boca seca'],
                  ['dientes_amarillos',  'Dientes amarillos o manchados'],
                ] as [keyof FormState, string][]).map(([key, label]) => (
                  <CheckRow key={key} label={label} value={!!form[key]} onChange={v => set(key, v as never)} />
                ))}
              </div>

              <div style={S.section}>
                <p style={S.sectionTitle}>Hábitos de higiene</p>
                <CheckRow label="Uso de hilo dental" value={!!form.usa_hilo_dental} onChange={v => set('usa_hilo_dental', v)} />
                <CheckRow label="Uso de enjuague bucal" value={!!form.usa_enjuague_bucal} onChange={v => set('usa_enjuague_bucal', v)} />
                {form.usa_enjuague_bucal && (
                  <div style={{ marginTop: 8, marginBottom: 8 }}>
                    <input style={S.input} value={form.enjuague_frecuencia ?? ''} onChange={e => set('enjuague_frecuencia', e.target.value)} placeholder="¿Con qué frecuencia? (ej: diario)" />
                  </div>
                )}
                <CheckRow label="Cepillo interdental" value={!!form.cepillo_interdental} onChange={v => set('cepillo_interdental', v)} />
                <CheckRow label="Rechina los dientes (bruxismo)" value={!!form.rechinar_dientes} onChange={v => set('rechinar_dientes', v)} />
                <CheckRow label="Muerde las mejillas o labios" value={!!form.muerde_mejillas} onChange={v => set('muerde_mejillas', v)} />
                <CheckRow label="Cepilla la lengua" value={!!form.cepilla_lengua} onChange={v => set('cepilla_lengua', v)} />
                <div style={{ marginTop: 12, marginBottom: 8 }}>
                  <label style={S.label}>Tipo de cepillo</label>
                  <select style={S.select} value={form.tipo_cepillo ?? ''} onChange={e => set('tipo_cepillo', e.target.value)}>
                    <option value="">— Seleccionar —</option>
                    <option value="suave">Suave</option>
                    <option value="medio">Medio</option>
                    <option value="duro">Duro</option>
                    <option value="electrico">Eléctrico</option>
                  </select>
                </div>
                <div>
                  <label style={S.label}>Pasta dental que usa</label>
                  <input style={S.input} value={form.pasta_dientes ?? ''} onChange={e => set('pasta_dientes', e.target.value)} placeholder="ej: Colgate, Sensodyne..." />
                </div>
              </div>

              <div style={S.section}>
                <p style={S.sectionTitle}>Hábitos que pueden afectar tu salud bucal</p>
                {([
                  ['carbon_activado',   'Carbón activado para blanquear'],
                  ['curcuma',           'Cúrcuma en dientes'],
                  ['shots_limon',       'Shots de limón en ayunas'],
                  ['enjuague_vinagre',  'Enjuague con vinagre'],
                  ['bebidas_alcoholicas','Consumo de alcohol'],
                  ['energetico',        'Bebidas energéticas'],
                  ['cafeteria',         'Café frecuente'],
                  ['cigarrillo',        'Cigarrillo'],
                  ['vape',              'Vape / cigarrillo electrónico'],
                  ['marihuana',         'Marihuana'],
                  ['bicarbonato',       'Bicarbonato en dientes'],
                  ['palillo',           'Uso de palillo de madera'],
                  ['enjuague_sal',      'Enjuague con agua y sal'],
                ] as [keyof FormState, string][]).map(([key, label]) => (
                  <CheckRow key={key} label={label} value={!!form[key]} onChange={v => set(key, v as never)} />
                ))}
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <button style={{ ...S.btnSecondary, flex: '0 0 auto' }} onClick={() => setStep(2)}>← Atrás</button>
                <button
                  style={{ ...S.btnPrimary, flex: 1, marginTop: 0, background: '#059669', opacity: saving ? 0.7 : 1 }}
                  onClick={handleSubmit}
                  disabled={saving}
                >
                  {saving ? 'Enviando...' : 'Enviar mis datos ✓'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
