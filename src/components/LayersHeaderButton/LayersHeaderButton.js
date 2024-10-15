import React, { useEffect } from 'react';
import { connect, useSelector, useDispatch } from 'react-redux';
import actions from 'actions';
import selectors from 'selectors';
import core from 'core';
import { toggleAnnotationsVisibility } from '../LayersPanel/helper';

import Button from 'components/Button';
import FlyoutMenu from 'components/FlyoutMenu/FlyoutMenu';
import Layer from 'components/Layer';

function LayersHeaderButton(props) {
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
      if (core.isFullPDFEnabled()) {
        toggleAnnotationsVisibility(layers).then(() => {
          documentViewer.refreshAll();
          documentViewer.updateView();
        });
      } else {
        documentViewer.refreshAll();
        documentViewer.updateView();
      }
    }
  }, [layers]);

  return (
    <>
      <Button title="Layers" img="ic-layer-22px" dataElement="layersMenuButton" onClick={props.onClick}></Button>

      <FlyoutMenu trigger="layersMenuButton" menu="layersMenu">
        {(layers?.length || 0) > 0 &&
          layers.map((layer, i) => (
            <Layer key={layer.id} layer={layer} layerUpdated={(updatedLayer) => onLayerUpdated(updatedLayer, i)} />
          ))}
      </FlyoutMenu>
    </>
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

const connectedLayersHeaderButton = connect(mapStateToProps, mapDispatchToProps)(LayersHeaderButton);

export default connectedLayersHeaderButton;
