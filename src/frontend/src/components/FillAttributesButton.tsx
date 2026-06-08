import { Edit3 } from 'lucide-react';
import { useFillAttributesStore } from '../../stores/fillAttributesStore';

interface FillAttributesButtonProps {
  itemId: string;
  disabled?: boolean;
}

export default function FillAttributesButton({ itemId, disabled }: FillAttributesButtonProps) {
  const openModal = useFillAttributesStore((state) => state.openModal);

  const handleClick = () => {
    openModal(itemId);
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`
        flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors
        ${disabled
          ? 'bg-surface text-slate-500 cursor-not-allowed'
          : 'bg-primary hover:bg-primary-hover text-white'
        }
      `}
      title="Preencher Atributos"
    >
      <Edit3 size={18} />
      <span>Preencher Atributos</span>
    </button>
  );
}