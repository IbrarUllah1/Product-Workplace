import React, { useState } from 'react';
import {
  Calculator, RefreshCw, Download, FileText, TrendingUp, Target,
  AlertCircle, CheckCircle, BarChart3, Layers, Hash, Percent
} from 'lucide-react';
import {
  SampleMethod,
  SampleCalculation,
  SampleSelection,
  SampleItem,
  Stratum,
  SampleDocumentation
} from '../../types/auditorWorkspace';

export const SamplingModule: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'calculator' | 'selection' | 'documentation'>('calculator');
  const [method, setMethod] = useState<SampleMethod>('random');
  
  // Calculator inputs
  const [populationSize, setPopulationSize] = useState<number>(1000);
  const [confidenceLevel, setConfidenceLevel] = useState<number>(95);
  const [expectedError, setExpectedError] = useState<number>(2);
  const [tolerableError, setTolerableError] = useState<number>(5);
  
  // Calculation result
  const [calculation, setCalculation] = useState<SampleCalculation | null>(null);
  
  // Sample selection
  const [selection, setSelection] = useState<SampleSelection | null>(null);
  const [populationData, setPopulationData] = useState<any[]>([]);
  
  // Stratified sampling
  const [strata, setStrata] = useState<Stratum[]>([]);

  const calculateSampleSize = () => {
    // Simplified sample size formula
    const z = confidenceLevel === 99 ? 2.576 : confidenceLevel === 95 ? 1.96 : 1.645;
    const p = expectedError / 100;
    const e = (tolerableError - expectedError) / 100;
    
    let sampleSize = Math.ceil((z * z * p * (1 - p)) / (e * e));
    
    // Finite population correction
    if (populationSize < 10000) {
      sampleSize = Math.ceil(sampleSize / (1 + ((sampleSize - 1) / populationSize)));
    }
    
    const result: SampleCalculation = {
      populationSize,
      confidenceLevel,
      expectedError,
      tolerableError,
      sampleSize,
      method,
      calculatedAt: new Date()
    };
    
    setCalculation(result);
  };

  const generateRandomSample = () => {
    if (!calculation) return;
    
    const sampleItems: SampleItem[] = [];
    const selectedIndices = new Set<number>();
    
    while (selectedIndices.size < calculation.sampleSize) {
      const randomIndex = Math.floor(Math.random() * populationSize);
      if (!selectedIndices.has(randomIndex)) {
        selectedIndices.add(randomIndex);
        sampleItems.push({
          id: `item-${randomIndex}`,
          originalIndex: randomIndex + 1,
          value: Math.floor(Math.random() * 10000) + 100,
          selected: true,
          tested: false
        });
      }
    }
    
    sampleItems.sort((a, b) => a.originalIndex - b.originalIndex);
    
    const result: SampleSelection = {
      id: `selection-${Date.now()}`,
      populationId: 'pop-001',
      method: 'random',
      sampleSize: calculation.sampleSize,
      selectedItems: sampleItems,
      selectionCriteria: `Random sample of ${calculation.sampleSize} items from population of ${populationSize}`,
      randomSeed: Date.now()
    };
    
    setSelection(result);
  };

  const generateSystematicSample = () => {
    if (!calculation) return;
    
    const interval = Math.floor(populationSize / calculation.sampleSize);
    const startPoint = Math.floor(Math.random() * interval) + 1;
    
    const sampleItems: SampleItem[] = [];
    for (let i = 0; i < calculation.sampleSize; i++) {
      const index = startPoint + (i * interval);
      if (index <= populationSize) {
        sampleItems.push({
          id: `item-${index}`,
          originalIndex: index,
          value: Math.floor(Math.random() * 10000) + 100,
          selected: true,
          tested: false
        });
      }
    }
    
    const result: SampleSelection = {
      id: `selection-${Date.now()}`,
      populationId: 'pop-001',
      method: 'systematic',
      sampleSize: sampleItems.length,
      selectedItems: sampleItems,
      selectionCriteria: `Systematic sample with interval ${interval}, starting at item ${startPoint}`
    };
    
    setSelection(result);
  };

  const generateStratifiedSample = () => {
    if (!calculation || strata.length === 0) return;
    
    const totalPopulation = strata.reduce((sum, s) => sum + s.populationSize, 0);
    const sampleItems: SampleItem[] = [];
    
    strata.forEach((stratum, idx) => {
      const stratumSample = Math.ceil((stratum.populationSize / totalPopulation) * calculation.sampleSize);
      
      for (let i = 0; i < stratumSample; i++) {
        const randomIndex = Math.floor(Math.random() * stratum.populationSize);
        sampleItems.push({
          id: `item-${idx}-${randomIndex}`,
          originalIndex: randomIndex + 1,
          value: Math.floor(Math.random() * 10000) + 100,
          stratum: stratum.name,
          selected: true,
          tested: false
        });
      }
    });
    
    const result: SampleSelection = {
      id: `selection-${Date.now()}`,
      populationId: 'pop-001',
      method: 'stratified',
      sampleSize: sampleItems.length,
      selectedItems: sampleItems,
      selectionCriteria: `Stratified sample across ${strata.length} strata with proportional allocation`,
      stratificationKey: 'account-type'
    };
    
    setSelection(result);
  };

  const generateMUSSample = () => {
    if (!calculation) return;
    
    const totalValue = 5000000; // Mock population value
    const interval = Math.floor(totalValue / calculation.sampleSize);
    
    const sampleItems: SampleItem[] = [];
    let cumulativeValue = 0;
    let nextSample = Math.floor(Math.random() * interval);
    
    for (let i = 0; i < populationSize; i++) {
      const itemValue = Math.floor(Math.random() * 10000) + 100;
      cumulativeValue += itemValue;
      
      if (cumulativeValue >= nextSample && sampleItems.length < calculation.sampleSize) {
        sampleItems.push({
          id: `item-${i}`,
          originalIndex: i + 1,
          value: itemValue,
          selected: true,
          tested: false
        });
        nextSample += interval;
      }
    }
    
    const result: SampleSelection = {
      id: `selection-${Date.now()}`,
      populationId: 'pop-001',
      method: 'monetary-unit',
      sampleSize: sampleItems.length,
      selectedItems: sampleItems,
      selectionCriteria: `Monetary unit sample with interval $${interval.toLocaleString()} from population value of $${totalValue.toLocaleString()}`
    };
    
    setSelection(result);
  };

  const handleGenerateSample = () => {
    switch (method) {
      case 'random':
        generateRandomSample();
        break;
      case 'systematic':
        generateSystematicSample();
        break;
      case 'stratified':
        generateStratifiedSample();
        break;
      case 'monetary-unit':
        generateMUSSample();
        break;
    }
    setActiveTab('selection');
  };

  const exportSample = () => {
    if (!selection) return;
    
    const csv = [
      ['Item Number', 'Value', 'Stratum', 'Status'].join(','),
      ...selection.selectedItems.map(item => 
        [item.originalIndex, item.value, item.stratum || '', item.tested ? 'Tested' : 'Not Tested'].join(',')
      )
    ].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sample-${selection.id}.csv`;
    a.click();
  };

  const addStratum = () => {
    setStrata([...strata, {
      name: `Stratum ${strata.length + 1}`,
      populationSize: 0,
      populationValue: 0,
      sampleSize: 0,
      items: []
    }]);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900">Sampling Module</h1>
        <p className="text-gray-600 mt-1">Statistical sample calculator & selection tools</p>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="flex gap-4 px-6">
          <button
            onClick={() => setActiveTab('calculator')}
            className={`py-3 px-4 font-medium border-b-2 transition-colors ${
              activeTab === 'calculator'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center gap-2">
              <Calculator className="w-4 h-4" />
              Sample Size Calculator
            </div>
          </button>
          <button
            onClick={() => setActiveTab('selection')}
            className={`py-3 px-4 font-medium border-b-2 transition-colors ${
              activeTab === 'selection'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              Sample Selection
            </div>
          </button>
          <button
            onClick={() => setActiveTab('documentation')}
            className={`py-3 px-4 font-medium border-b-2 transition-colors ${
              activeTab === 'documentation'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Documentation
            </div>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {activeTab === 'calculator' && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              {/* Sampling Method Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sampling Method
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {(['random', 'systematic', 'stratified', 'monetary-unit'] as SampleMethod[]).map(m => (
                    <button
                      key={m}
                      onClick={() => setMethod(m)}
                      className={`p-3 border rounded-lg text-sm font-medium transition-colors ${
                        method === m
                          ? 'bg-blue-50 border-blue-600 text-blue-700'
                          : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {m.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Fields */}
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Hash className="w-4 h-4 inline mr-1" />
                    Population Size
                  </label>
                  <input
                    type="number"
                    value={populationSize}
                    onChange={(e) => setPopulationSize(Number(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Percent className="w-4 h-4 inline mr-1" />
                    Confidence Level (%)
                  </label>
                  <select
                    value={confidenceLevel}
                    onChange={(e) => setConfidenceLevel(Number(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="90">90%</option>
                    <option value="95">95%</option>
                    <option value="99">99%</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Expected Error Rate (%)
                  </label>
                  <input
                    type="number"
                    value={expectedError}
                    onChange={(e) => setExpectedError(Number(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    step="0.1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tolerable Error Rate (%)
                  </label>
                  <input
                    type="number"
                    value={tolerableError}
                    onChange={(e) => setTolerableError(Number(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    step="0.1"
                  />
                </div>
              </div>

              {/* Stratified Sampling Setup */}
              {method === 'stratified' && (
                <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-gray-900">Strata Configuration</h3>
                    <button
                      onClick={addStratum}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      + Add Stratum
                    </button>
                  </div>
                  <div className="space-y-2">
                    {strata.map((stratum, idx) => (
                      <div key={idx} className="flex gap-2 items-center">
                        <input
                          type="text"
                          value={stratum.name}
                          onChange={(e) => {
                            const newStrata = [...strata];
                            newStrata[idx].name = e.target.value;
                            setStrata(newStrata);
                          }}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded text-sm"
                          placeholder="Stratum name"
                        />
                        <input
                          type="number"
                          value={stratum.populationSize}
                          onChange={(e) => {
                            const newStrata = [...strata];
                            newStrata[idx].populationSize = Number(e.target.value);
                            setStrata(newStrata);
                          }}
                          className="w-32 px-3 py-2 border border-gray-300 rounded text-sm"
                          placeholder="Size"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Calculate Button */}
              <button
                onClick={calculateSampleSize}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-medium flex items-center justify-center gap-2"
              >
                <Calculator className="w-5 h-5" />
                Calculate Sample Size
              </button>

              {/* Calculation Result */}
              {calculation && (
                <div className="mt-6 p-6 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-start gap-4">
                    <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">Sample Size Calculated</h3>
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div>
                          <p className="text-sm text-gray-600">Required Sample Size</p>
                          <p className="text-3xl font-bold text-green-600">{calculation.sampleSize}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Sampling %</p>
                          <p className="text-2xl font-bold text-gray-900">
                            {((calculation.sampleSize / calculation.populationSize) * 100).toFixed(1)}%
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Method</p>
                          <p className="text-sm font-medium text-gray-900 capitalize">
                            {calculation.method.replace('-', ' ')}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={handleGenerateSample}
                        className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-medium flex items-center gap-2"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Generate Sample
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'selection' && (
          <div className="max-w-6xl mx-auto">
            {selection ? (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                {/* Selection Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Sample Selection Results</h2>
                      <p className="text-gray-600 mt-1">{selection.selectionCriteria}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={exportSample}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                      >
                        <Download className="w-4 h-4" />
                        Export to Excel
                      </button>
                      <button
                        onClick={handleGenerateSample}
                        className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Regenerate
                      </button>
                    </div>
                  </div>

                  {/* Statistics */}
                  <div className="grid grid-cols-4 gap-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-sm text-blue-700 font-medium">Total Selected</p>
                      <p className="text-2xl font-bold text-blue-900">{selection.selectedItems.length}</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="text-sm text-green-700 font-medium">Tested</p>
                      <p className="text-2xl font-bold text-green-900">
                        {selection.selectedItems.filter(i => i.tested).length}
                      </p>
                    </div>
                    <div className="bg-yellow-50 p-4 rounded-lg">
                      <p className="text-sm text-yellow-700 font-medium">Pending</p>
                      <p className="text-2xl font-bold text-yellow-900">
                        {selection.selectedItems.filter(i => !i.tested).length}
                      </p>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <p className="text-sm text-purple-700 font-medium">Total Value</p>
                      <p className="text-2xl font-bold text-purple-900">
                        ${selection.selectedItems.reduce((sum, i) => sum + i.value, 0).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sample Items Table */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Item #</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Value</th>
                        {method === 'stratified' && (
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stratum</th>
                        )}
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {selection.selectedItems.slice(0, 50).map(item => (
                        <tr key={item.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.originalIndex}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">${item.value.toLocaleString()}</td>
                          {method === 'stratified' && (
                            <td className="px-6 py-4 text-sm text-gray-600">{item.stratum}</td>
                          )}
                          <td className="px-6 py-4">
                            {item.tested ? (
                              <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded">
                                Tested
                              </span>
                            ) : (
                              <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-700 rounded">
                                Pending
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-sm">
                            <button className="text-blue-600 hover:text-blue-700 font-medium">
                              Mark Tested
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-200">
                <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No sample selected</p>
                <p className="text-gray-400 text-sm mt-1">Calculate sample size and generate selection first</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'documentation' && (
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Sample Documentation</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sampling Objective</label>
                <textarea
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Describe the objective of this sampling procedure..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Population Description</label>
                <textarea
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  rows={2}
                  placeholder="Describe the population being sampled..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Justification for Method</label>
                <textarea
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Explain why this sampling method was chosen..."
                />
              </div>
              
              {calculation && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-3">Calculation Summary</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-600">Population Size:</span>
                      <span className="ml-2 font-medium">{calculation.populationSize.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Sample Size:</span>
                      <span className="ml-2 font-medium">{calculation.sampleSize}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Confidence Level:</span>
                      <span className="ml-2 font-medium">{calculation.confidenceLevel}%</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Tolerable Error:</span>
                      <span className="ml-2 font-medium">{calculation.tolerableError}%</span>
                    </div>
                  </div>
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Conclusion</label>
                <textarea
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  rows={4}
                  placeholder="Summarize the sampling results and conclusion..."
                />
              </div>
              
              <div className="flex gap-3">
                <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-medium">
                  Save Documentation
                </button>
                <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Export to PDF
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SamplingModule;
