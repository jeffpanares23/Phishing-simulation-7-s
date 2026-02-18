
import React from 'react';
// Fixed: Scenario is now exported from '../types'
import { Scenario } from '../types';
import { Heading, Subheading, Body, GoldDivider } from './Typography';
import SenderInspector from './SenderInspector';

interface Props {
  scenario: Scenario;
  onDecision: (isTrust: boolean) => void;
}

const ScenarioCard: React.FC<Props> = ({ scenario, onDecision }) => {
  return (
    <div className="bg-white border border-gray-100 p-8 w-full max-w-2xl mx-auto transition-all">
      <div className="flex justify-between items-center mb-6">
        <span className="text-[10px] font-bold tracking-widest uppercase py-1 px-3 bg-[#800000] text-white">
          {scenario.type} Scenario
        </span>
        <span className="text-[10px] text-gray-400 font-bold uppercase">
          NIST TRUST S-Module
        </span>
      </div>

      <div className="mb-8 bg-gray-50/50 p-4 border-l-4 border-[#D4AF37]">
        <div className="text-xs text-gray-500 uppercase font-bold mb-1">Context:</div>
        <div className="text-sm italic text-gray-600">{scenario.context}</div>
      </div>

      <div className="border border-gray-200 rounded-lg p-6 mb-8">
        <SenderInspector 
          displayName={scenario.displayName} 
          fullAddress={scenario.fullAddress} 
        />
        
        <div className="mb-4">
          <div className="text-xs text-gray-400 uppercase font-bold">Subject:</div>
          <div className="font-bold text-gray-800">{scenario.subject}</div>
        </div>

        <GoldDivider />

        <div className="text-gray-700 text-sm whitespace-pre-wrap leading-relaxed">
          {scenario.body}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <Subheading className="text-center text-lg">Do you trust this sender?</Subheading>
        <div className="flex gap-4">
          <button 
            onClick={() => onDecision(true)}
            className="flex-1 py-4 border-2 border-[#800000] text-[#800000] font-bold hover:bg-[#800000] hover:text-white transition-all uppercase tracking-widest text-sm"
          >
            I Trust This
          </button>
          <button 
            onClick={() => onDecision(false)}
            className="flex-1 py-4 bg-[#800000] text-white font-bold hover:bg-[#600000] transition-all uppercase tracking-widest text-sm"
          >
            Verify First
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScenarioCard;
