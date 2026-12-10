import { useRef, useState, type FormEvent } from 'react';
import { CalendarDays, CheckCircle2, Clock3, Moon, Sun, Sunset } from 'lucide-react';
import { getLeadTrackingFields } from '../../utils/leadTracking';
import styles from './SummerIntensiveForm.module.css';

const LEVELS = [
  { value: 'A1', description: 'Iniciante' },
  { value: 'A2', description: 'Básico' },
  { value: 'B1', description: 'Intermediário' },
  { value: 'B2', description: 'Intermediário avançado' },
  { value: 'C1', description: 'Avançado' },
  { value: 'C2', description: 'Domínio' },
];

const GOALS = [
  'Viagem',
  'Trabalho / carreira',
  'Estudos / intercâmbio',
  'Cultura / lazer',
];

const SCHEDULES = [
  {
    value: 'manha',
    label: 'Manhã',
    time: '8h00 às 9h20',
    Icon: Sun,
  },
  {
    value: 'tarde',
    label: 'Tarde',
    time: '14h00 às 15h20',
    Icon: Sunset,
  },
  {
    value: 'noite',
    label: 'Noite',
    time: '19h00 às 20h20',
    Icon: Moon,
  },
];

const WEEKDAYS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error' | 'preview';

export default function SummerIntensiveForm() {
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [selectedShift, setSelectedShift] = useState('');
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [scheduleError, setScheduleError] = useState('');
  const [otherGoalSelected, setOtherGoalSelected] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const firstWeekdayInput = useRef<HTMLInputElement>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) {
      return;
    }

    if (selectedDays.length !== 3) {
      setScheduleError('Selecione exatamente 3 dias da semana para sua turma.');
      firstWeekdayInput.current?.focus();
      return;
    }

    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      setStatus('preview');
      return;
    }

    setStatus('submitting');
    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => {
      if (typeof value === 'string') {
        body.append(key, value);
      }
    });

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });

      if (!response.ok) {
        throw new Error(`Form submission failed with status ${response.status}`);
      }

      setStatus('success');
      form.reset();
      setSelectedShift('');
      setSelectedDays([]);
      setScheduleError('');
      setOtherGoalSelected(false);
    } catch (error) {
      console.error('Could not submit summer intensive pre-registration', error);
      setStatus('error');
    }
  };

  const tracking = getLeadTrackingFields();

  return (
    <section className={styles.section} id="intensivao-verao" aria-labelledby="summer-intensive-title">
      <div className={styles.card}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>
            <CalendarDays size={15} aria-hidden="true" />
            Turma de verão 2027
          </span>
          <h2 id="summer-intensive-title">Seu espanhol pode ir mais longe neste verão.</h2>
          <p className={styles.subtitle}>Pré-inscrição gratuita · um nível inteiro em 3 meses</p>
          <p className={styles.startDate}>
            <CalendarDays size={19} aria-hidden="true" />
            <span>
              <span className={styles.startDateLabel}>Início das aulas</span>
              <strong>11 de janeiro de 2027</strong>
            </span>
          </p>
        </header>

        <form
          className={styles.form}
          name="pre-inscricao-intensivao-verao-2027"
          method="POST"
          action="/"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="form-name" value="pre-inscricao-intensivao-verao-2027" />
          <input type="hidden" name="subject" value="Nova pre-inscricao - Intensivao de Verao 2027" />
          <input type="hidden" name="curso" value="Intensivao de Verao 2027" />
          <input type="hidden" name="inicioAulas" value="11 de janeiro de 2027" />
          <input type="hidden" name="utmSource" value={tracking.utmSource} />
          <input type="hidden" name="utmMedium" value={tracking.utmMedium} />
          <input type="hidden" name="utmCampaign" value={tracking.utmCampaign} />
          <input type="hidden" name="utmContent" value={tracking.utmContent} />
          <input type="hidden" name="utmTerm" value={tracking.utmTerm} />
          <input type="hidden" name="landingPage" value={tracking.landingPage} />
          <input type="hidden" name="referrer" value={tracking.referrer} />
          <input type="hidden" name="deviceType" value={tracking.deviceType} />
          <div className={styles.honeypot} aria-hidden="true">
            <label htmlFor="summer-intensive-bot-field">Não preencha este campo</label>
            <input id="summer-intensive-bot-field" name="bot-field" tabIndex={-1} autoComplete="off" />
          </div>

          <fieldset className={`${styles.fieldset} ${styles.levelFieldset}`}>
            <legend>Qual nível você quer estudar?</legend>
            <p className={styles.fieldHint}>Escolha uma opção.</p>
            <div className={styles.levelGrid}>
              {LEVELS.map((level) => (
                <label key={level.value} className={styles.choiceCard}>
                  <input type="radio" name="nivel" value={level.value} required />
                  <span className={styles.choiceText}>
                    <strong>{level.value}</strong>
                    <small>{level.description}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className={`${styles.fieldset} ${styles.goalFieldset}`}>
            <legend>Qual é seu objetivo com o espanhol?</legend>
            <p className={styles.fieldHint}>Opcional · selecione várias</p>
            <div className={styles.goalGrid}>
              {GOALS.map((goal) => (
                <label key={goal} className={styles.checkChoice}>
                  <input type="checkbox" name="objetivos" value={goal} />
                  <span>{goal}</span>
                </label>
              ))}
              <label className={styles.checkChoice}>
                <input
                  type="checkbox"
                  name="objetivos"
                  value="Outro"
                  checked={otherGoalSelected}
                  onChange={(event) => setOtherGoalSelected(event.target.checked)}
                />
                <span>Outro</span>
              </label>
            </div>
            {otherGoalSelected && (
              <label className={styles.otherGoal}>
                Conte um pouco mais
                <input type="text" name="outroObjetivo" maxLength={120} />
              </label>
            )}
          </fieldset>

          <fieldset className={`${styles.fieldset} ${styles.scheduleFieldset}`}>
            <legend>Qual horário combina com sua rotina?</legend>
            <p className={styles.fieldHint}>
              São 3 aulas por semana, com 1h20 cada. Escolha um turno e exatamente 3 dias, incluindo sábado entre as opções.
            </p>
            <div className={styles.shiftGrid}>
              {SCHEDULES.map(({ value, label, time, Icon }) => (
                <label key={value} className={styles.shiftCard}>
                  <input
                    type="radio"
                    name="turnoPreferido"
                    value={label}
                    checked={selectedShift === value}
                    onChange={() => setSelectedShift(value)}
                    required
                  />
                  <Icon size={20} aria-hidden="true" />
                  <strong>{label}</strong>
                  <small>{time}</small>
                </label>
              ))}
            </div>
            {selectedShift && (
              <div className={styles.weekdaySection}>
                <span className={styles.weekdayLabel}>Escolha 3 dias por semana:</span>
                <div className={styles.weekdayGrid}>
                  {WEEKDAYS.map((day) => {
                    const schedule = SCHEDULES.find((item) => item.value === selectedShift);
                    const isSelected = selectedDays.includes(day);
                    return (
                      <label key={day} className={styles.weekdayChoice}>
                        <input
                          ref={day === WEEKDAYS[0] ? firstWeekdayInput : undefined}
                          type="checkbox"
                          name="diasPreferidos"
                          value={`${day} - ${schedule?.time ?? ''}`}
                          checked={isSelected}
                          disabled={!isSelected && selectedDays.length === 3}
                          onChange={(event) => {
                            setSelectedDays((currentDays) => (
                              event.target.checked
                                ? [...currentDays, day]
                                : currentDays.filter((selectedDay) => selectedDay !== day)
                            ));
                            setScheduleError('');
                          }}
                        />
                        <span>{day}</span>
                      </label>
                    );
                  })}
                </div>
                {scheduleError && (
                  <p className={styles.scheduleError} role="alert">
                    {scheduleError}
                  </p>
                )}
              </div>
            )}
            <p className={styles.scheduleNote}>
              <Clock3 size={15} aria-hidden="true" />
              Cada aula dura 1h20. A equipe confirmará a disponibilidade dos 3 dias; informar preferências não reserva uma vaga.
            </p>
          </fieldset>

          <fieldset className={`${styles.fieldset} ${styles.contactFieldset}`}>
            <legend>Como podemos falar com você?</legend>
            <div className={styles.personalFields}>
              <label>
                Nome
                <input type="text" name="nome" autoComplete="name" maxLength={100} required />
              </label>
              <label>
                WhatsApp
                <input
                  type="tel"
                  name="whatsapp"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="(00) 00000-0000"
                  maxLength={24}
                  required
                />
              </label>
              <label>
                E-mail
                <input type="email" name="email" autoComplete="email" maxLength={120} required />
              </label>
            </div>
          </fieldset>

          <div className={styles.consent}>
            <input
              id="summer-intensive-consent"
              type="checkbox"
              name="consentimentoContato"
              value="sim"
              required
            />
            <div className={styles.consentCopy}>
              <label htmlFor="summer-intensive-consent">
                Li e aceito os termos e condições da pré-inscrição.
              </label>
              <button
                type="button"
                className={styles.termsLink}
                aria-haspopup="dialog"
                onClick={() => setShowTerms(true)}
              >
                Ler termos e condições
              </button>
            </div>
          </div>

          <button type="submit" className={styles.submitButton} disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Enviando...' : 'Quero fazer minha pré-inscrição gratuita'}
          </button>

          {status === 'preview' && (
            <p className={styles.previewMessage} role="status">
              <CheckCircle2 size={18} aria-hidden="true" />
              Prévia local: seus dados não foram enviados. O envio será testado após configurar o formulário no deploy.
            </p>
          )}
          {status === 'success' && (
            <p className={styles.successMessage} role="status">
              Recebemos seu interesse! Nossa equipe entrará em contato para conversar sobre a turma.
            </p>
          )}
          {status === 'error' && (
            <p className={styles.errorMessage} role="alert">
              Não foi possível enviar agora. Tente novamente mais tarde.
            </p>
          )}
        </form>
      </div>
      {showTerms && (
        <div className={styles.termsOverlay} role="presentation" onClick={() => setShowTerms(false)}>
          <div
            className={styles.termsDialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="summer-intensive-terms-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h3 id="summer-intensive-terms-title">Termos e condições</h3>
            <p>
              A pré-inscrição é gratuita e não garante uma vaga. O Intensivão é um curso pago;
              nossa equipe confirmará disponibilidade, valores e próximos passos com você.
            </p>
            <p>
              Autorizo a Horizonte Espanhol a entrar em contato comigo por WhatsApp ou e-mail para
              falar sobre o Intensivão de Verão 2027.
            </p>
            <button type="button" className={styles.termsCloseButton} onClick={() => setShowTerms(false)}>
              Entendi
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
