import React, { useState } from 'react';
import { CODEX_DATA } from '../data/codexData';
import { soundFx } from '../audio/soundEffects';
import { BookOpen, Search, X } from 'lucide-react';


interface CodexModalProps {
  initialTopicId?: string;
  soundEnabled: boolean;
  onClose: () => void;
}

export const CodexModal: React.FC<CodexModalProps> = ({
  initialTopicId,
  soundEnabled,
  onClose
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    initialTopicId || CODEX_DATA[0].id
  );

  const filteredTopics = CODEX_DATA.filter(t =>
    t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.summary.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedTopic = CODEX_DATA.find(t => t.id === selectedTopicId) || CODEX_DATA[0];

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      background: 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      padding: '2rem'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '1000px',
        height: '80vh',
        background: '#090d16',
        borderRadius: '16px',
        border: '2px solid #7000ff66',
        boxShadow: '0 0 30px #7000ff22',
        display: 'grid',
        gridTemplateRows: 'auto 1fr',
        overflow: 'hidden'
      }}>
        {/* Top Bar */}
        <div style={{
          padding: '1.2rem 1.8rem',
          background: '#0f172a',
          borderBottom: '1px solid #1e293b',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'

        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <BookOpen size={24} color="#7000ff" />
            <h3 style={{ margin: 0, color: '#fff', fontSize: '1.3rem', fontFamily: 'monospace' }}>
              128-BIT MACHINE LEARNING CODEX
            </h3>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ position: 'relative' }}>
              <Search size={16} color="#64748b" style={{ position: 'absolute', left: '10px', top: '10px' }} />
              <input
                type="text"
                placeholder="Search ML topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  background: '#1e293b',
                  color: '#fff',
                  border: '1px solid #334155',
                  padding: '0.4rem 0.8rem 0.4rem 2.2rem',
                  borderRadius: '6px',
                  fontFamily: 'monospace',
                  width: '220px'
                }}
              />
            </div>

            <button
              onClick={() => { onClose(); soundFx.playClick(soundEnabled); }}
              style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Content Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', overflow: 'hidden' }}>
          {/* Sidebar Topics List */}
          <div style={{ background: '#090d16', borderRight: '1px solid #1e293b', overflowY: 'auto', padding: '0.8rem' }}>
            {filteredTopics.map(topic => (
              <div
                key={topic.id}
                onClick={() => { setSelectedTopicId(topic.id); soundFx.playClick(soundEnabled); }}
                style={{
                  padding: '0.8rem 1rem',
                  borderRadius: '8px',
                  marginBottom: '0.4rem',
                  background: selectedTopicId === topic.id ? '#1e293b' : 'transparent',
                  borderLeft: selectedTopicId === topic.id ? '4px solid #7000ff' : '4px solid transparent',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ fontSize: '0.7rem', color: '#7000ff', fontFamily: 'monospace', fontWeight: 'bold' }}>
                  ACT 0{topic.actId} // {topic.category.toUpperCase()}
                </div>
                <div style={{ color: selectedTopicId === topic.id ? '#00f0ff' : '#cbd5e1', fontSize: '0.9rem', fontWeight: 'bold' }}>
                  {topic.title}
                </div>
              </div>
            ))}
          </div>

          {/* Main Topic Detail View */}
          <div style={{ padding: '2rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <span style={{ background: '#1e293b', color: '#00f0ff', padding: '0.3rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', fontFamily: 'monospace' }}>
                {selectedTopic.category}
              </span>
              <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: '0.5rem 0 0 0' }}>{selectedTopic.title}</h2>
            </div>

            <div style={{ background: '#0f172a', padding: '1.2rem', borderRadius: '12px', borderLeft: '4px solid #00f0ff', color: '#e2e8f0', lineHeight: '1.6' }}>
              <strong>Summary:</strong> {selectedTopic.summary}
            </div>

            <div>
              <h4 style={{ color: '#00ff66', fontFamily: 'monospace', marginBottom: '0.5rem' }}>Detailed Explanation</h4>
              <p style={{ color: '#94a3b8', lineHeight: '1.7', fontSize: '1rem' }}>{selectedTopic.explanation}</p>
            </div>

            {selectedTopic.formulas && selectedTopic.formulas.length > 0 && (
              <div>
                <h4 style={{ color: '#ffaa00', fontFamily: 'monospace', marginBottom: '0.5rem' }}>Mathematical Formulas</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {selectedTopic.formulas.map((form, idx) => (
                    <div key={idx} style={{ background: '#1e293b', padding: '0.8rem 1.2rem', borderRadius: '8px', border: '1px solid #334155', color: '#fff', fontFamily: 'monospace' }}>
                      {form}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h4 style={{ color: '#7000ff', fontFamily: 'monospace', marginBottom: '0.5rem' }}>Key Takeaways</h4>
              <ul style={{ color: '#cbd5e1', paddingLeft: '1.2rem', lineHeight: '1.6' }}>
                {selectedTopic.keyTakeaways.map((take, idx) => (
                  <li key={idx}>{take}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
