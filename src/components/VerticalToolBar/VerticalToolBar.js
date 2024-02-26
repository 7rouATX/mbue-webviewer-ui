import React, { useEffect } from 'react';
import classNames from 'classnames';
import { useStore, useSelector } from 'react-redux';

import DataElements from 'constants/dataElement';

import ActionButton from '../ActionButton';
import setToolModeAndGroup from 'helpers/setToolModeAndGroup';

import selectors from 'selectors';

import './VerticalToolBar.scss';

const VerticalToolBar = () => {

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

  /*
   pan Pan
   freetext AnnotationCreateFreeText
   highlight AnnotationCreateTextHighlight
   stickynote AnnotationCreateSticky
   arrow AnnotationCreateArrow
   line AnnotationCreateLine
   polygon AnnotationCreatePolygon
   rectangle AnnotationCreateRectangle
   arc AnnotationCreateArc
   cloud AnnotationCreatePolygonCloud
   distance AnnotationCreateDistanceMeasurement
   */

  const tools = [
    {
      dataElement: 'panToolButton',
      text: 'tool.pan',
      handlerKey: 'Pan',
    },
    {
      dataElement: 'freeTextToolButton',
      text: 'Text',
      handlerKey: 'AnnotationCreateFreeText'
    },
    {
      dataElement: 'textHighlightToolButton',
      text: 'Highlight',
      handlerKey: 'AnnotationCreateTextHighlight'
    },
    {
      dataElement: 'stickyToolButton',
      text: 'Sticky',
      handlerKey: 'AnnotationCreateSticky'
    },
    {
      dataElement: 'arrowToolButton',
      text: 'Arrow',
      handlerKey: 'AnnotationCreateArrow'
    },
    {
      dataElement: 'lineToolButton',
      text: 'Line',
      handlerKey: 'AnnotationCreateLine'
    },
    {
      dataElement: 'polygonToolButton',
      text: 'Polygon',
      handlerKey: 'AnnotationCreatePolygon'
    },
    {
      dataElement: 'shapeToolGroupButton',
      text: 'Rect',
      handlerKey: 'AnnotationCreateRectangle',
    },
    {
      dataElement: 'arcMeasurementToolButton',
      text: 'Arc',
      handlerKey: 'AnnotationCreateArc'
    },
    {
      dataElement: 'cloudToolButton',
      text: 'Cloud',
      handlerKey: 'AnnotationCreatePolygonCloud'
    },
    {
      dataElement: 'distanceMeasurementToolButton',
      text: 'Measure',
      handlerKey: 'AnnotationCreateDistanceMeasurement'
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
              <CustomToolButton
                tool={tool}
                key={idx}
              />
            );
          })
        }
      </div>
    </div>
  );
};

const CustomToolButton = ({ tool }) => {

  const store = useStore();

  const handleSetToolModeAndGroup = (toolMode) => {
    setToolModeAndGroup(store, toolMode);
  };

  const [
    isActive,
  ] = useSelector(
    (state) => [
      selectors.getActiveToolName(state) === tool.handlerKey,
    ],
  );

  return (
    <ActionButton
      className={classNames('Button tool-button', { 'active': isActive})}
      dataElement={tool.dataElement}
      label={tool.text}
      onClick={() => handleSetToolModeAndGroup(tool.handlerKey)}
    />
  );
};

export default VerticalToolBar;