import React, { createContext, useContext, useState } from 'react';

import DataElements from 'constants/dataElement';

export const useMbueToolContext = () => useContext(MbueToolContext);

const MbueToolContext = createContext();

const toolGroupElements = {
  'comment': {
    buttonName: DataElements.TOOL_COMMENT_OVERLAY_BUTTON,
    element: DataElements.TOOL_COMMENT_MENU
  },
  'draw': {
    buttonName: DataElements.TOOL_DRAW_OVERLAY_BUTTON,
    element: DataElements.TOOL_DRAW_MENU
  },
  'measure': {
    buttonName: DataElements.TOOL_MEASURE_OVERLAY_BUTTON,
    element: DataElements.TOOL_MEASURE_MENU
  },
  'mobile': {
    buttonName: DataElements.TOOL_MOBILE_OVERLAY_BUTTON,
    element: DataElements.TOOL_MOBILE_MENU
  }
};

const toolGroups = {
  'comment': [
    {
      dataElement: 'stickyToolButton',
      text: 'annotation.stickyNote',
      handlerKey: 'AnnotationCreateSticky',
      img: 'icon-tool-comment-line',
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
  ],
  'draw': [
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
  ],
  'measure': [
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
  ]
};


export const MbueToolProvider = ({ children }) => {
  const [focusedTools, setFocusedTools] = useState({
    'comment': {
      dataElement: 'stickyToolButton',
      text: 'annotation.stickyNote',
      handlerKey: 'AnnotationCreateSticky',
      img: 'icon-tool-comment-line',
    },
    'draw': {
      dataElement: 'freeHandToolButton',
      text: 'annotation.freehand',
      handlerKey: 'AnnotationCreateFreeHand',
      img: 'icon-tool-pen-line',
    },
    'measure': {
      dataElement: 'distanceMeasurementToolButton',
      text: 'Distance Measurement',
      handlerKey: 'AnnotationCreateDistanceMeasurement',
      img: 'icon-tool-measurement-distance-line',
    },
    'mobile': {
      dataElement: 'stickyToolButton',
      text: 'annotation.stickyNote',
      handlerKey: 'AnnotationCreateSticky',
      img: 'icon-tool-comment-line',
    }
  });

  const allTools = _.flatten(Object.keys(toolGroups).map((toolGroup) => toolGroups[toolGroup]));

  const setFocusedTool = (groupName, tool) => {
    setFocusedTools((prevFocusedTools) => ({
      ...prevFocusedTools,
      [groupName]: tool
    }));
  };

  const getToolData = (toolGroup, toolName) => {
    if (toolGroup === 'mobile') {
      return allTools.find((tool) => tool.handlerKey === toolName);
    } else {
      return toolGroups[toolGroup].find((tool) => tool.handlerKey === toolName);
    }
  };

  const getToolGroupNameByHandlerKey = (handlerKey) => {
    for (const groupName in toolGroups) {
      if (toolGroups[groupName].some((tool) => tool.handlerKey === handlerKey)) {
        return groupName;
      }
    }
    return null; // Return null if no matching tool group is found
  };


  return (
    <MbueToolContext.Provider value={{
      focusedTools,
      setFocusedTool,
      toolGroups,
      toolGroupElements,
      allTools,
      getToolData,
      getToolGroupNameByHandlerKey
    }}>
      {children}
    </MbueToolContext.Provider>
  );
};

