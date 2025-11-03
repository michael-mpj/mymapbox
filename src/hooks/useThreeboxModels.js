// useThreeboxModels - Custom hook for managing 3D models in Three.js
import { useState, useCallback } from 'react';

// Predefined model configurations for Three.js primitives
export const MODEL_PRESETS = {
  CUBE: {
    type: 'cube',
    scale: { x: 50, y: 50, z: 50 },
    rotation: { x: Math.PI / 2, y: 0, z: 0 },
    color: 0x00ff00,
  },
  CYLINDER: {
    type: 'cylinder',
    scale: { x: 25, y: 100, z: 25 },
    rotation: { x: Math.PI / 2, y: 0, z: 0 },
    color: 0xff0000,
  },
  SPHERE: {
    type: 'sphere',
    scale: { x: 30, y: 30, z: 30 },
    rotation: { x: 0, y: 0, z: 0 },
    color: 0x0000ff,
  },
};

const useThreeboxModels = (initialModels = []) => {
  const [models, setModels] = useState(initialModels);
  const [loadingModels, setLoadingModels] = useState(new Set());
  const [errors, setErrors] = useState({});

  // Add a new model
  const addModel = useCallback(modelConfig => {
    const modelId = `model-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newModel = {
      id: modelId,
      ...modelConfig,
    };

    setModels(prev => [...prev, newModel]);
    return modelId;
  }, []);

  // Remove a model by ID
  const removeModel = useCallback(modelId => {
    setModels(prev => prev.filter(model => model.id !== modelId));
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[modelId];
      return newErrors;
    });
  }, []);

  // Update a model
  const updateModel = useCallback((modelId, updates) => {
    setModels(prev =>
      prev.map(model =>
        model.id === modelId ? { ...model, ...updates } : model
      )
    );
  }, []);

  // Clear all models
  const clearModels = useCallback(() => {
    setModels([]);
    setErrors({});
    setLoadingModels(new Set());
  }, []);

  // Set loading state for a model
  const setModelLoading = useCallback((modelId, loading) => {
    setLoadingModels(prev => {
      const newSet = new Set(prev);
      if (loading) {
        newSet.add(modelId);
      } else {
        newSet.delete(modelId);
      }
      return newSet;
    });
  }, []);

  // Set error for a model
  const setModelError = useCallback((modelId, error) => {
    setErrors(prev => ({
      ...prev,
      [modelId]: error,
    }));
  }, []);

  // Helper function to create a model with preset configuration
  const addModelWithPreset = useCallback(
    (preset, coordinates, customOptions = {}) => {
      const presetConfig = MODEL_PRESETS[preset];
      if (!presetConfig) {
        throw new Error(`Unknown preset: ${preset}`);
      }

      const modelConfig = {
        coordinates,
        ...presetConfig,
        ...customOptions,
      };

      return addModel(modelConfig);
    },
    [addModel]
  );

  // Helper function to find model by ID
  const findModel = useCallback(
    modelId => {
      return models.find(model => model.id === modelId);
    },
    [models]
  );

  // Get models by type
  const getModelsByType = useCallback(
    type => {
      return models.filter(model => model.type === type);
    },
    [models]
  );

  return {
    models,
    loadingModels,
    errors,
    addModel,
    removeModel,
    updateModel,
    clearModels,
    setModelLoading,
    setModelError,
    addModelWithPreset,
    findModel,
    getModelsByType,
    // Computed values
    isLoading: loadingModels.size > 0,
    hasErrors: Object.keys(errors).length > 0,
    modelCount: models.length,
  };
};

export default useThreeboxModels;
