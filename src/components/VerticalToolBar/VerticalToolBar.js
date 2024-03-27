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
   select AnnotationEdit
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
  /*
    Callout
    Freehand
    Delete
    Area
    Perimeter
   */

  const tools = [
    // {
    //   dataElement: 'marqueeZoomTool',
    //   text: 'Zoom',
    //   img: 'icon-header-zoom-marquee',
    //   handlerKey: 'MarqueeZoomTool'
    // },
    {
      dataElement: 'selectToolButton',
      text: 'tool.select',
      handlerKey: 'AnnotationEdit',
      img: 'icon-pointer',
    },
    {
      dataElement: 'panToolButton',
      text: 'tool.pan',
      handlerKey: 'Pan',
      img: 'icon-header-pan',
    },
    {
      dataElement: 'freeTextToolButton',
      text: 'annotation.freetext',
      handlerKey: 'AnnotationCreateFreeText',
      img: 'icon-tool-text-free-text',
    },
    {
      dataElement: 'textHighlightToolButton',
      text: 'annotation.highlight',
      handlerKey: 'AnnotationCreateTextHighlight',
      img: 'icon-tool-text-manipulation-highlight',
    },
    {
      dataElement: 'stickyToolButton',
      text: 'annotation.stickyNote',
      handlerKey: 'AnnotationCreateSticky',
      img: 'icon-tool-comment-line',
    },
    {
      dataElement: 'calloutToolButton',
      text: 'annotation.callout',
      handlerKey: 'AnnotationCreateCallout',
      img: 'icon-tool-callout-line',
    },
    {
      dataElement: 'cloudToolButton',
      text: 'annotation.polygonCloud',
      handlerKey: 'AnnotationCreatePolygonCloud',
      img: 'icon-tool-shape-cloud',
    },
    {
      dataElement: 'freeHandToolButton',
      text: 'annotation.freehand',
      handlerKey: 'AnnotationCreateFreeHand',
      img: 'icon-tool-pen-line',
    },
    {
      dataElement: 'lineToolButton',
      text: 'annotation.line',
      handlerKey: 'AnnotationCreateLine',
      img: 'icon-tool-shape-line',
    },
    {
      dataElement: 'polygonToolButton',
      text: 'annotation.polygon',
      handlerKey: 'AnnotationCreatePolygon',
      img: 'icon-tool-shape-polygon',
    },
    {
      dataElement: 'arrowToolButton',
      text: 'Arrow',
      handlerKey: 'AnnotationCreateArrow',
      img: 'icon-tool-shape-arrow',
    },
    {
      dataElement: 'eraserToolButton',
      text: 'Erase',
      handlerKey: 'AnnotationEraserTool',
      img: 'ic_annotation_eraser_black_24px',
    },
    {
      dataElement: 'distanceMeasurementToolButton',
      text: 'Distance Measurement',
      handlerKey: 'AnnotationCreateDistanceMeasurement',
      img: 'icon-tool-measurement-distance-line',
    },
    {
      dataElement: 'areaMeasurementToolButton',
      text: 'Area Measurement',
      handlerKey: 'AnnotationCreateAreaMeasurement',
      img: 'icon-tool-measurement-area-polygon-line',
    },
    {
      dataElement: 'perimeterMeasurementToolButton',
      text: 'Perimeter Measurement',
      handlerKey: 'AnnotationCreatePerimeterMeasurement',
      img: 'icon-tool-measurement-perimeter',
    }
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
      className={classNames('Button tool-button', { 'active': isActive })}
      dataElement={tool.dataElement}
      title={tool.text}
      img={tool.img}
      onClick={() => handleSetToolModeAndGroup(tool.handlerKey)}
      forceTooltipPosition={'left'}
    />
  );
};

export default VerticalToolBar;