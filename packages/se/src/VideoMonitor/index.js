import React, { useEffect, useMemo, useState } from 'react';
import '@vtx/player/lib/live-player/style';
import { MyEmpty } from '@vtx/co';
import { Image, Text, TreeSelect } from '@vtx/ui';
import http from '../utils/request';
import { fetchFirstWaterSupplyPlantFacility } from '../service/service';
import {
  buildLivePlayerProps,
  buildChannelsByNode,
  buildVideoChannelRequestParams,
  buildVideoPreviewRequestParams,
  buildVideoMonitorRequestParams,
  ensureRuntimeSystemInfo,
  findFirstDevice,
  findNodeById,
  normalizeVideoTreeData,
  parseVideoChannelResponse,
} from './logic';
import topTitleBg from '../ProductionOverviewCards/assets/topTitleBg.png';
import topTitleIcon from '../ProductionOverviewCards/assets/topTitleIcon.svg';
import './index.less';

const prefix = 'se-video-monitor';

export default function VideoMonitor() {
  const [LivePlayerComponent, setLivePlayerComponent] = useState(null);
  const [treeData, setTreeData] = useState([]);
  const [value, setValue] = useState('');
  const [videoList, setVideoList] = useState([]);
  const [playerProps, setPlayerProps] = useState(null);
  const [currentTitle, setCurrentTitle] = useState('');

  useEffect(() => {
    let cancelled = false;
    let timerId = null;

    const ensureGlobalPlayerBinding = () => {
      if (!window.WSPlayer) {
        window.WSPlayer = {};
      }

      try {
        window.eval('var WSPlayer = window.WSPlayer;');
      } catch (error) {
        // ignore
      }
    };

    const loadPlayerModule = async () => {
      ensureGlobalPlayerBinding();

      try {
        const playerModule = await import('@vtx/player');
        if (!cancelled) {
          setLivePlayerComponent(() => playerModule.LivePlayer);
        }
      } catch (error) {
        if (!cancelled) {
          timerId = window.setTimeout(loadPlayerModule, 300);
        }
      }
    };

    loadPlayerModule();

    return () => {
      cancelled = true;
      if (timerId) {
        window.clearTimeout(timerId);
      }
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadVisTree() {
      ensureRuntimeSystemInfo();

      const [res, facility] = await Promise.all([
        http.get('/cloud/vis/base/np/videoCommon/loadVisTree.smvc', {
          body: buildVideoMonitorRequestParams(),
        }),
        fetchFirstWaterSupplyPlantFacility(),
      ]);

      if (cancelled) {
        return;
      }

      setCurrentTitle(facility?.name || '');

      const rawTreeData = Array.isArray(res?.data?.items?.[0]?.children)
        ? res.data.items[0].children
        : [];
      const nextTreeData = normalizeVideoTreeData(rawTreeData);
      setTreeData(nextTreeData);

      const firstDevice = findFirstDevice(rawTreeData);
      if (firstDevice) {
        const firstChannels = buildChannelsByNode(firstDevice);
        setValue(firstDevice.id);
        setVideoList(firstChannels);
        return;
      }

      const firstNode = Array.isArray(rawTreeData) ? rawTreeData[0] : null;
      if (firstNode?.id) {
        setValue(firstNode.id);
        setVideoList(buildChannelsByNode(firstNode));
      }
    }

    loadVisTree();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadPlayerInfo() {
      const firstChannel = Array.isArray(videoList) ? videoList[0] : null;
      if (!firstChannel?.id) {
        setPlayerProps(null);
        return;
      }

      try {
        ensureRuntimeSystemInfo();

        const channelResp = await http.get('/cloud/vis/base/cp/videoDevice/loadTheVideoChannel.smvc', {
          body: buildVideoChannelRequestParams(firstChannel.id),
        });
        const channel = parseVideoChannelResponse(channelResp?.data);
        if (!channel) {
          setPlayerProps(null);
          return;
        }

        const previewResp = await http.get('/cloud/vis/base/cp/artemis/previewUrl.smvc', {
          body: buildVideoPreviewRequestParams(channel),
        });

        if (cancelled) {
          return;
        }

        setPlayerProps(buildLivePlayerProps(channel, previewResp?.data));
      } catch (error) {
        if (!cancelled) {
          setPlayerProps(null);
        }
      }
    }

    loadPlayerInfo();

    return () => {
      cancelled = true;
    };
  }, [videoList]);

  const onChange = (nextValue) => {
    const node =
      findNodeById(treeData, nextValue) || findNodeById(treeData, String(nextValue));
    const channels = buildChannelsByNode(node);
    setVideoList(channels);
    setValue('');
    window.setTimeout(() => {
      setValue(nextValue);
    }, 100);
  };

  const activeChannelId = useMemo(() => {
    const firstChannel = Array.isArray(videoList) ? videoList[0] : null;
    return firstChannel?.id || '';
  }, [videoList]);

  return (
    <div className={prefix}>
      <div className={`${prefix}-content`}>
        {currentTitle ? (
          <div className={`${prefix}-title-wrap`}>
            <div className={`${prefix}-custom-title`}>
              <Image
                src={topTitleBg}
                wrapperClassName={`${prefix}-custom-title-bg`}
                width={420}
                height={32}
                alt=""
              />
              <div className={`${prefix}-custom-title-main`}>
                <Image
                  src={topTitleIcon}
                  wrapperClassName={`${prefix}-custom-title-icon`}
                  width={15.116}
                  height={12}
                  alt=""
                />
                <Text
                  text={currentTitle}
                  className={`${prefix}-custom-title-text`}
                />
                <Image
                  src={topTitleIcon}
                  wrapperClassName={`${prefix}-custom-title-icon ${prefix}-custom-title-icon-right`}
                  width={15.116}
                  height={12}
                  alt=""
                />
              </div>
              <div className={`${prefix}-custom-title-line`} />
            </div>
          </div>
        ) : null}

        <TreeSelect
          treeData={treeData}
          onChange={onChange}
          value={value}
          width={580}
          height={68}
          fontSize={16}
          paddingLeft={20}
          paddingRight={28}
          arrowRight={20}
        />

        {activeChannelId && playerProps && LivePlayerComponent ? (
          <div className={`${prefix}-player-shell`}>
            <div className={`${prefix}-player-window`}>
              <LivePlayerComponent {...playerProps} width={580} height={300} />
            </div>
          </div>
        ) : (
          <div className={`${prefix}-empty-shell`}>
            <MyEmpty style={{ height: 435 }} text="暂无数据" />
          </div>
        )}
      </div>
    </div>
  );
}
