import React, { useEffect, useState } from 'react';
import classNames from 'classnames';

import { useMbueToolContext } from 'src/context/MbueToolContext';

import actions from 'actions';
import { useStore, useSelector, useDispatch } from 'react-redux';

import ActionButton from 'components/ActionButton';
import Icon from 'components/Icon';

import setToolModeAndGroup from 'helpers/setToolModeAndGroup';

import selectors from 'selectors';

import { useTranslation } from 'react-i18next';

import { isMac, isMobile } from 'helpers/device';

import './MbueToolMenu.scss';

const MbueToolMenu = ({ toolGroupName }) => {
  const store = useStore();

  const dispatch = useDispatch();

  const [t] = useTranslation();

  const {
    toolGroups,
    toolGroupElements,
    setFocusedTool,
    allTools
  } = useMbueToolContext();

  const handleSetToolModeAndGroup = (tool) => {
    setToolModeAndGroup(store, tool.handlerKey);
    setFocusedTool(toolGroupName, tool);
    dispatch(actions.closeElements(toolGroupElements[toolGroupName].element));
  };

  const [
    activeTool,
  ] = useSelector(
    (state) => [
      selectors.getActiveToolName(state),
    ],
  );


  const [tools, setTools] = useState(null);
  useEffect(() => {
    setTools(toolGroups[toolGroupName]);

  }, [toolGroups]);

  return (
    <div className={'MbueToolMenu'}>
      {
        tools && toolGroupName !== 'mobile' && tools.map((tool, index) => {

          const title = tool.text;

          let shortcutKey = title.slice(title.indexOf('.') + 1);

          let hasShortcut = t(`shortcut.${shortcutKey}`).indexOf('.') === -1;
          let shortcut = t(`shortcut.${shortcutKey}`);
          if (isMac) {
            shortcut = shortcut.replace('Ctrl', 'Cmd');
          }

          return (
            <ActionButton
              key={index}
              className={classNames('ActionButton tool-button', { 'active': activeTool === tool.handlerKey })}
              dataElement={tool.dataElement}
              // title={tool.text}
              // label={tool.text}
              // img={tool.img}
              onClick={() => handleSetToolModeAndGroup(tool)}
              forceTooltipPosition={'left'}
            >
              <div className={'WithinActionButtonContainer'}>
                <div className={'IconAndTitle'}>
                  <Icon
                    className={'Icon'}
                    glyph={tool.img}
                  />
                  {t(tool.text)}
                </div>
                <span className='shortcutLabel'>
                  {hasShortcut ? shortcut : undefined}
                </span>
              </div>
            </ActionButton>
          );
        }
        )
      }
      {
        allTools && toolGroupName === 'mobile' && allTools.map((tool, index) => {
          return (
            <ActionButton
              key={index}
              className={classNames('ActionButton tool-button', { 'active': activeTool === tool.handlerKey })}
              dataElement={tool.dataElement}
              // title={tool.text}
              // label={tool.text}
              // img={tool.img}
              onClick={() => handleSetToolModeAndGroup(tool)}
              forceTooltipPosition={'left'}
            >
              <div className={'WithinActionButtonContainer'}>
                <div className={'IconAndTitle'}>
                  <Icon
                    className={'Icon'}
                    glyph={tool.img}
                  />
                  {t(tool.text)}
                </div>
                <span className='shortcutLabel'>
                </span>
              </div>
            </ActionButton>
          );
        })
      }
    </div>
  );
};

export default MbueToolMenu;

// const MbueMobileMenu = ({ toolGroupName }) => {
//   const store = useStore();

//   const { allTools, setFocusedTool, focusedTools } = useMbueToolContext();

//   const [
//     activeTool,
//   ] = useSelector(
//     (state) => [
//       selectors.getActiveToolName(state),
//     ],
//   );

//   const handleSetToolModeAndGroup = (tool) => {
//     setToolModeAndGroup(store, tool.handlerKey);
//     setFocusedTool(toolGroupName, tool);
//   };

//   return (
//     <div className={'MbueMobileMenu'}>
      
//     </div>
//   );
// };