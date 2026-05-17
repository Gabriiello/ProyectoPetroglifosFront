import { Wand2, Grid3x3, Paintbrush } from 'lucide-react';

export default function ModeSelector({ mode, onModeChange }) {
  return (
    <div className="mode-buttons">
      <button
        onClick={() => onModeChange('single')}
        className={`mode-btn ${mode === 'single' ? 'active' : 'inactive'}`}
      >
        <Wand2 size={20} />
        Imagen individual
      </button>
      <button
        onClick={() => onModeChange('multiple')}
        className={`mode-btn ${mode === 'multiple' ? 'active' : 'inactive'}`}
      >
        <Grid3x3 size={20} />
        Multiples imagenes
      </button>
      <button
        onClick={() => onModeChange('restoration')}
        className={`mode-btn ${mode === 'restoration' ? 'active' : 'inactive'}`}
      >
        <Paintbrush size={20} />
        Segmentacion de petroglifos
      </button>
    </div>
  );
}
