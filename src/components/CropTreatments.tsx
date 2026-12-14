import { useState } from 'react'

type Treatment = { passes: string; loss: string }

// Editable example values in the mobile design. The area slider already includes all passes.
const examples: Record<string, Treatment> = {
  'Пропашные (кукуруза, подсолнечник)': { passes: '4', loss: '4' },
  Свёкла: { passes: '5', loss: '3' },
  'Картофель и овощи': { passes: '6', loss: '5' },
}

export default function CropTreatments({ crops, visible }: { crops: string[]; visible: boolean }) {
  const [values, setValues] = useState(examples)
  // Preserve edits if rotating the phone switches to the desktop layout.
  if (!visible) return null

  function update(crop: string, key: keyof Treatment, value: string) {
    setValues((current) => ({ ...current, [crop]: { ...current[crop], [key]: value } }))
  }

  return (
    <fieldset className="crop-field treatments">
      <legend>3. Число обработок за сезон</legend>
      {!crops.length && <p>Выберите культуры в пункте 2.</p>}
      {crops.map((crop) => (
        <div className="treatment-row" key={crop}>
          <span>{crop}</span>
          <input
            type="number"
            inputMode="numeric"
            min="1"
            step="1"
            aria-label={`Число обработок, ${crop}`}
            placeholder="0"
            value={values[crop]?.passes ?? ''}
            onChange={(event) => update(crop, 'passes', event.target.value)}
          />
          <label>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              max="100"
              step="any"
              aria-label={`Процент вытаптывания, ${crop}`}
              placeholder="0"
              value={values[crop]?.loss ?? ''}
              onChange={(event) => update(crop, 'loss', event.target.value)}
            />
            % вытаптывания
          </label>
        </div>
      ))}
    </fieldset>
  )
}
