import React, { useEffect } from 'react';
import { connect, useSelector, useDispatch } from 'react-redux';
import actions from 'actions';
import selectors from 'selectors';
import core from 'core';
// import { toggleAnnotationsVisibility } from '../LayersPanel/helper';

import LayerButton from 'components/Layer/LayerButton';

function LayersToggleButtons() {
  const dispatch = useDispatch();

  const [layers] = useSelector((state) => [selectors.getLayers(state)]);

  function setLayers(updatedLayers) {
    dispatch(actions.setLayers(updatedLayers));
  }

  function onLayerUpdated(updatedLayer, index) {
    // new references for redux state
    const newLayers = [...layers];
    newLayers[index] = updatedLayer;
    if (setLayers) {
      setLayers(newLayers);
    }
  }

  useEffect(() => {
    const documentViewer = core.getDocumentViewer();
    const doc = core.getDocument();
    if (doc) {
      doc.setLayersArray(layers);
      // if (core.isFullPDFEnabled()) {
      //   toggleAnnotationsVisibility(layers).then(() => {
      //     documentViewer.refreshAll();
      //     documentViewer.updateView();
      //   });
      // } else {
      const annots = core.getAnnotationManager().getAnnotationsList();
      const diffLayer = layers.find((layer) => layer.name.toLowerCase().includes('smart diff'));
      if (diffLayer) {
        if (diffLayer.visible) {
          annots.forEach((annot) => {
            if (annot.Author === 'mbue') {
              annot.Hidden = false;
            }
          });
        } else {
          annots.forEach((annot) => {
            if (annot.Author === 'mbue') {
              annot.Hidden = true;
            }
          });
        }
      }

      documentViewer.refreshAll();
      documentViewer.updateView();
      // }
    }
  }, [layers]);

  return (
    <div style={{ display: 'flex', flexDirection: 'row-reverse', gap: '4px' }}>
      {(layers?.length || 0) > 0 &&
        layers.some((layer) => layer.name.toLowerCase().includes('smart')) &&
        layers.map((layer, i) => (
          <LayerButton key={layer.id} layer={layer} layerUpdated={(updatedLayer) => onLayerUpdated(updatedLayer, i)} />
        ))}
    </div>
  );
}

const mapStateToProps = (state) => {
  const isActive = selectors.isElementOpen(state, 'layersMenu');
  return {
    isActive,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    onClick: () => {
      dispatch(actions.toggleElement('layersMenu'));
    },
  };
};

const connectedLayersToggleButtons = connect(mapStateToProps, mapDispatchToProps)(LayersToggleButtons);

export default connectedLayersToggleButtons;
