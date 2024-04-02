import React, { useEffect, useState } from 'react';
import classNames from 'classnames';
import { useStore, useSelector } from 'react-redux';

import DataElements from 'constants/dataElement';

import ActionButton from 'components/ActionButton';
import setToolModeAndGroup from 'helpers/setToolModeAndGroup';

import ToggleElementButton from 'components/ToggleElementButton';

import selectors from 'selectors';

import './MbueToolRow.scss';
import { useMbueToolContext } from 'src/context/MbueToolContext';

const MbueToolRow = () => {

  const { toolGroups, toolGroupElements, setFocusedTool, getToolGroupNameByHandlerKey, getToolData } = useMbueToolContext();

  const store = useStore();


  // Listener for shortcut key presses to switch tools
  useEffect(() => {
    let currentValue;

    const handleChange = () => {
      let previousValue = currentValue;
      const state = store.getState();
      currentValue = state.viewer.activeToolName;
      if (previousValue !== currentValue) {
        const toolGroup = getToolGroupNameByHandlerKey(currentValue);

        if (toolGroup && getToolData(toolGroup, currentValue)) {
          setFocusedTool(toolGroup, getToolData(toolGroup, currentValue));
        }
      }
    };
    const unsubscribe = store.subscribe(handleChange);
    return unsubscribe;
  }, [store, setFocusedTool]);

  return (
    <div
      className={classNames('MbueToolRowContainer')}
    >
      <div className="MbueToolRow">
        {
          Object.keys(toolGroups).map((key, index) => (
            <MbueToolButton key={index} toolGroupName={key} toolGroup={toolGroups[key]} toolElements={toolGroupElements} />
          ))
        }
      </div>
    </div>
  );
};

const MbueToolButton = ({ toolGroupName, toolGroup, toolElements }) => {

  const store = useStore();

  const { focusedTools, setFocusedTool } = useMbueToolContext();

  const handleSetToolModeAndGroup = (toolMode) => {
    setToolModeAndGroup(store, toolMode);
    setFocusedTool(toolGroupName, toolGroup.find((tool) => tool.handlerKey === toolMode));
  };

  const [
    activeTool,
    isMenuActive
  ] = useSelector(
    (state) => [
      selectors.getActiveToolName(state),
      selectors.isElementOpen(state, toolElements[toolGroupName].element)
    ],
  );

  return (
    <>
      {
        focusedTools && focusedTools[toolGroupName] && (
          <div data-element={(toolElements[toolGroupName].buttonName + '_CONTAINER')} className={classNames('MbueToolButtonAndOverlay', { 'active': activeTool === focusedTools[toolGroupName].handlerKey, 'menuActive':isMenuActive })}>
            <ActionButton
              className={classNames('ActionButton tool-button', { 'active': activeTool === focusedTools[toolGroupName].handlerKey })}
              dataElement={focusedTools[toolGroupName].dataElement}
              title={focusedTools[toolGroupName].text}
              img={focusedTools[toolGroupName].img}
              onClick={() => handleSetToolModeAndGroup(focusedTools[toolGroupName].handlerKey)}
              forceTooltipPosition={'bottom'}
            >
            </ActionButton>
            <ToggleElementButton
              className={classNames('MbueMenuOverlayButton', 'OverlayButton', { 'active': isMenuActive })}
              img={`icon-chevron-${isMenuActive ? 'up' : 'down'}`}
              // img={`icon-chevron-${'down'}`}
              element={toolElements[toolGroupName].element}
              dataElement={toolElements[toolGroupName].buttonName}
              title={`${toolGroupName.charAt(0).toUpperCase() + toolGroupName.slice(1)} Tools`}
              forceTooltipPosition={'left'}
              tabIndex={-1}
            />
          </div>
        )
      }
    </>
  );
};

export default MbueToolRow;