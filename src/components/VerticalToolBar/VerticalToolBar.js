import React, { useEffect } from 'react';
import classNames from 'classnames';
import { useStore, useSelector } from 'react-redux';

import DataElements from 'constants/dataElement';

import ActionButton from '../ActionButton';
import setToolModeAndGroup from 'helpers/setToolModeAndGroup';

import selectors from 'selectors';

import './VerticalToolBar.scss';

const VerticalToolBar = () => {
  const store = useStore();

  const handleSetToolModeAndGroup = (toolMode) => {
    setToolModeAndGroup(store, toolMode);
  };

  const rightPanelDataElements = [
    DataElements.SEARCH_PANEL,
    'notesPanel',
    'redactionPanel',
    'watermarkPanel',
    'wv3dPropertiesPanel',
    'textEditingPanel',
    'comparePanel'
  ];

  const isAnyRightPanelOpen = useSelector(state =>
    rightPanelDataElements.some((dataElement) => selectors.isElementOpen(state, dataElement))
  );

  const tools = [
    {
      dataElement: 'freeTextToolButton',
      text: 'Text',
      img: '',
      handlerKey: 'AnnotationCreateFreeText'
    },
    {
      dataElement: 'textHighlightToolButton',
      text: 'Highlight',
      img: '',
      handlerKey: 'AnnotationCreateTextHighlight'
    },
    {
      dataElement: 'calibrationToolButton',
      handlerKey: 'AnnotationCreateCalibrationMeasurement',
      img: '',
      text: 'Calibrate',
    },
    {
      dataElement: 'distanceMeasurementToolButton',
      // img: 'icon-tool-measurement-distance-line',
      img: '',
      text: 'Measure',
      handlerKey: 'AnnotationCreateDistanceMeasurement'
    },
    {
      dataElement: 'panToolButton',
      text: 'tool.pan',
      img: 'icon-header-pan',
      handlerKey: 'Pan',
    },
    {
      dataElement: 'shapeToolGroupButton',
      text: 'Rect',
      img: '',
      handlerKey: 'AnnotationCreateRectangle',
    },
  ];

  return (
    <div
      className={classNames('verticalToolBarContainer', { 'closed': isAnyRightPanelOpen })}
    >
      <div className="verticalToolBar">
        {
          tools.map((tool, idx) => {
            return (
              <ActionButton
                key={idx}
                className="Button tool-button"
                dataElement={tool.dataElement}
                label={tool.text}
                title={tool.text}
                // img={tool.img}
                onClick={() => handleSetToolModeAndGroup(tool.handlerKey)}
              />
            );
          })
        }
      </div>
    </div>
  );
};

export default VerticalToolBar;