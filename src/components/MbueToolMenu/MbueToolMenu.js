import React, { useEffect, useState } from 'react';
import classNames from 'classnames';

import { useMbueToolContext } from 'src/context/MbueToolContext';

import { useStore, useSelector } from 'react-redux';

import ActionButton from 'components/ActionButton';
import Icon from 'components/Icon';

import setToolModeAndGroup from 'helpers/setToolModeAndGroup';

import selectors from 'selectors';

import { useTranslation } from 'react-i18next';
import { shortcutAria } from 'helpers/hotkeysManager';

import { isMac, isWindows, isIOS, isAndroid } from 'helpers/device';

import './MbueToolMenu.scss';

const MbueToolMenu = ({ toolGroupName }) => {
  const store = useStore();

  const [t] = useTranslation();

  const {
    toolGroups,
    setFocusedTool,
  } = useMbueToolContext();

  const handleSetToolModeAndGroup = (toolMode) => {
    setToolModeAndGroup(store, toolMode);
    setFocusedTool(toolGroupName, toolGroups[toolGroupName].find((tool) => tool.handlerKey === toolMode));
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

  }, [toolGroups, toolGroupName]);

  return (
    <div className={'MbueToolMenu'}>
      {
        tools && tools.map((tool, index) => {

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
              onClick={() => handleSetToolModeAndGroup(tool.handlerKey)}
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
    </div>
  );
};

export default MbueToolMenu;