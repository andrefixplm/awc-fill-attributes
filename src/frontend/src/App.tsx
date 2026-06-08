import { useState } from 'react'
import FillAttributesButton from './components/FillAttributesButton'
import FillAttributesModal from './components/FillAttributesModal'

// Demo App - In real AWC, this would be integrated differently
function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [itemId] = useState('ITEMID:1') // Demo item ID

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">
          AWC Fill Attributes — Extension Demo
        </h1>
        
        <div className="bg-surface border border-border rounded-xl p-6">
          <h2 className="text-lg font-medium text-white mb-4">
            Custom Extension Integration Point
          </h2>
          <p className="text-slate-400 mb-6">
            This button would be integrated into the AWC toolbar via Style Sheet configuration.
            Click to open the Fill Attributes modal:
          </p>
          
          <FillAttributesButton 
            itemId={itemId}
            disabled={false}
          />
        </div>

        <FillAttributesModal 
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          itemId={itemId}
        />
      </div>
    </div>
  )
}

export default App