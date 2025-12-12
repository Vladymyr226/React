import { Box, Button, Tab, Tabs, Typography } from '@mui/material';
import { MouseEvent, ReactElement, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import DriveFolderUploadIcon from '@mui/icons-material/DriveFolderUpload';
import SettingsIcon from '@mui/icons-material/Settings';
import { Styles } from 'common/types';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectCrawlingLimitPageAmount,
  selectManagementFilters,
  selectPagesLimitPageAmount,
  selectSitemapsLimitPageAmount,
} from 'modules/content-overview/store/selectors';
import { selectGlobalFilters } from 'common/store/selectors';
import { useDebouncedCallback } from 'use-debounce';
import { publishersSettingsActions } from 'modules/settings/store/actions';
import {
  contentOverviewActions,
  crawlingActions,
  managementFiltersActions,
  pagesActions,
  sitemapsActions,
} from 'modules/content-overview/store/actions';
import { SearchInput } from 'common/ui/search-input';
import { userSettingsActions } from 'modules/user-settings/store/actions';
import { useNavigate, useParams } from 'react-router-dom';
import { URL_MANAGEMENT_NAV } from 'modules/settings/constants';
import { PagesTable } from './pages-table';
import { SitemapsTable } from './sitemaps-table';
import { UploadPopover } from './uploads-popover';
import { AddModal } from './add-modal';
import { CrawlingTable } from './crawling-table';
import { WithAsinsSelect } from './with-asins-select';
import { UrlManagementPopover } from './urls-management-popover';
import { AddedFoundedSelect } from './added-founded-select';

const styles: Styles = {
  head: { display: 'flex', alignItems: 'center' },
  rightSideContainer: { display: 'flex', alignItems: 'center', flexGrow: 1, justifyContent: 'flex-end' },
  uploadsBtn: { maxWidth: 180, width: '100%', marginLeft: 2 },
  tabs: { marginTop: 2 },
  tabsWrapper: { display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rescrap: { height: '48px' },
  urlManageBtn: { marginLeft: '10px' },
};

export function Management(): ReactElement {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const params = useParams<{ nav: URL_MANAGEMENT_NAV; id: string }>();

  const { limit: pagesLimit, page: pagesPage } = useSelector(selectPagesLimitPageAmount);
  const { limit: sitemapsLimit, page: sitemapsPage } = useSelector(selectSitemapsLimitPageAmount);
  const { limit: crawlingLimit, page: crawlingPage } = useSelector(selectCrawlingLimitPageAmount);
  const globalFilters = useSelector(selectGlobalFilters);
  const managementFilters = useSelector(selectManagementFilters);

  const [isInitialized, setIsInitialized] = useState<boolean>(false);
  const [uploadsBtnWidth, setUploadsBtnWidth] = useState<number>(0);
  const [uploadsAnchor, setUploadsAnchor] = useState<HTMLButtonElement | null>(null);
  const [urlManagementAnchor, setUrlManagementAnchor] = useState<HTMLButtonElement | null>(null);
  const [isAddSourceModalOpen, setIsAddSourceModalOpen] = useState<boolean>(false);
  const [withAsins, setWithAsins] = useState<number>(1);
  const [addedFounded, setAddedFounded] = useState<number>(1);
  const [isClickFilter, setisClickFilter] = useState<boolean>(false);

  const debouncedPages = useDebouncedCallback(() => {
    dispatch(
      pagesActions.get({
        limit: pagesLimit,
        offset: pagesLimit * pagesPage,
        publisherId: globalFilters.publisher_id,
        search: managementFilters?.search,
      })
    );
  }, 300);

  const debouncedSitemaps = useDebouncedCallback(() => {
    dispatch(
      sitemapsActions.get({
        limit: sitemapsLimit,
        offset: sitemapsLimit * sitemapsPage,
        publisherId: globalFilters.publisher_id,
        search: managementFilters?.search,
      })
    );
  }, 300);

  const debouncedCrawling = useDebouncedCallback(() => {
    dispatch(
      crawlingActions.get({
        limit: crawlingLimit,
        offset: crawlingLimit * crawlingPage,
        publisherId: globalFilters.publisher_id,
        search: managementFilters?.search,
        with_asins: withAsins,
        added_founded: addedFounded,
      })
    );
  }, 300);

  const debouncedCrawlingSearch = useDebouncedCallback(() => {
    dispatch(
      crawlingActions.get({
        limit: crawlingLimit,
        offset: 0,
        publisherId: globalFilters.publisher_id,
        search: managementFilters?.search,
        with_asins: withAsins,
        added_founded: addedFounded,
      })
    );
    if (!managementFilters?.search.length) dispatch(crawlingActions.changePage(1));
  }, 300);

  const handleUploadsPopoverClose = () => {
    setUploadsAnchor(null);
  };

  const handleUploadsPopoverOpen = (e: MouseEvent<HTMLButtonElement>) => {
    setUploadsAnchor(e.currentTarget);
  };

  const handleUrlManagementPopoverClose = () => {
    setUrlManagementAnchor(null);
  };

  const handleUrlManagementPopoverOpen = (e: MouseEvent<HTMLButtonElement>) => {
    setUrlManagementAnchor(e.currentTarget);
  };

  const handleAddSourceModalOpen = () => {
    setIsAddSourceModalOpen(true);
  };

  const handleAddSourceModalClose = () => {
    setIsAddSourceModalOpen(false);
  };

  const toStartChange = () => {
    dispatch(crawlingActions.canLoadMore(true));
    dispatch(crawlingActions.getReset());
    dispatch(crawlingActions.changePage(0));
  };

  const handleSearchChange = (search: string) => {
    toStartChange();
    dispatch(managementFiltersActions.changeSearch(search));
  };

  const handleWithAsinsChange = (value: number) => {
    setisClickFilter(true);
    toStartChange();
    setWithAsins(value);
  };

  const handleAddedFoundedChange = (value: number) => {
    setisClickFilter(true);
    toStartChange();
    setAddedFounded(value);
  };

  const handleUpdatePage = (message: string) => {
    toast.success(message);
    dispatch(
      pagesActions.get({
        limit: pagesLimit,
        offset: pagesLimit * pagesPage,
        publisherId: globalFilters.publisher_id,
        search: managementFilters?.search,
      })
    );
  };

  useEffect(() => {
    if (!isInitialized) return;
    debouncedPages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pagesLimit, pagesPage, globalFilters.publisher_id, managementFilters?.search]);

  useEffect(() => {
    if (!isInitialized) return;
    debouncedSitemaps();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sitemapsLimit, sitemapsPage, globalFilters.publisher_id, managementFilters?.search]);

  useEffect(() => {
    if (!isInitialized) return;
    debouncedCrawling();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [crawlingLimit, globalFilters.publisher_id]);

  useEffect(() => {
    if (!isInitialized) return;
    if (isClickFilter && !managementFilters?.search.length) {
      setisClickFilter(false);
      return;
    }
    debouncedCrawlingSearch();
    setisClickFilter(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [managementFilters?.search, withAsins, addedFounded]);

  useEffect(() => {
    setIsInitialized(true);

    dispatch(userSettingsActions.getUserSettingsInfo());
    dispatch(
      pagesActions.get({
        limit: pagesLimit,
        offset: pagesLimit * pagesPage,
        publisherId: globalFilters.publisher_id,
        search: managementFilters?.search,
      })
    );
    dispatch(
      sitemapsActions.get({
        limit: sitemapsLimit,
        offset: sitemapsLimit * sitemapsPage,
        publisherId: globalFilters.publisher_id,
        search: managementFilters?.search,
      })
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    dispatch(publishersSettingsActions.getMainPublisherInfo(String(globalFilters.publisher_id)));
    dispatch(contentOverviewActions.getCrawlingStatus({ publisherId: globalFilters.publisher_id }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [globalFilters.publisher_id]);

  const handleRescrapTab = () => {
    switch (params.nav) {
      case URL_MANAGEMENT_NAV.sitemaps:
        dispatch(
          contentOverviewActions.postRescrapTab(globalFilters.publisher_id, 'sitemap', () => debouncedSitemaps())
        );
        break;
      case URL_MANAGEMENT_NAV.urls:
        dispatch(contentOverviewActions.postRescrapTab(globalFilters.publisher_id, 'urls', () => debouncedPages()));
        break;
      case URL_MANAGEMENT_NAV.crawler:
        dispatch(
          contentOverviewActions.postRescrapTab(globalFilters.publisher_id, 'crawler', () => {
            toast.success('Urls transfer started successfully');
          })
        );
        break;
      default:
        break;
    }
  };

  const handleChangePath = (e: React.SyntheticEvent<Element, Event>, value: URL_MANAGEMENT_NAV) => {
    navigate(`/content-overview/management/${value}`);
  };

  const handleStepRender = () => {
    switch (params.nav) {
      case URL_MANAGEMENT_NAV.sitemaps:
        return <SitemapsTable handleUpdateSitemaps={debouncedSitemaps} />;

      case URL_MANAGEMENT_NAV.urls:
        return <PagesTable handleUpdatePage={handleUpdatePage} />;

      case URL_MANAGEMENT_NAV.crawler:
        return <CrawlingTable withAsins={withAsins} addedFounded={addedFounded} />;

      default:
        return <SitemapsTable handleUpdateSitemaps={debouncedSitemaps} />;
    }
  };

  useEffect(() => {
    const foundCurrentStep = Object.values(URL_MANAGEMENT_NAV).includes(params.nav as URL_MANAGEMENT_NAV);

    handleSearchChange('');

    if (foundCurrentStep) return;

    navigate(`/content-overview/management/${URL_MANAGEMENT_NAV.sitemaps}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.nav, navigate]);

  const getRescrapValue = () => {
    switch (params.nav) {
      case URL_MANAGEMENT_NAV.sitemaps:
        return 'Rescrape Sitemap';
      case URL_MANAGEMENT_NAV.urls:
        return 'Rescrape URLs';
      case URL_MANAGEMENT_NAV.crawler:
        return 'Add All';
      default:
        return '';
    }
  };

  return (
    <>
      <Box sx={styles.head}>
        <Typography variant="h4">URL Management</Typography>
        <Box sx={styles.rightSideContainer}>
          <SearchInput search={managementFilters.search} handleSearchChange={handleSearchChange} />
          {params.nav === URL_MANAGEMENT_NAV.urls && managementFilters.search && (
            <Button variant="contained" sx={styles.urlManageBtn} onClick={handleUrlManagementPopoverOpen}>
              <SettingsIcon />
            </Button>
          )}
          <WithAsinsSelect value={withAsins} onChange={handleWithAsinsChange} />
          {params.nav === URL_MANAGEMENT_NAV.crawler && (
            <AddedFoundedSelect value={addedFounded} onChange={handleAddedFoundedChange} />
          )}
          <Button
            variant="contained"
            sx={styles.uploadsBtn}
            ref={ref => setUploadsBtnWidth(ref?.clientWidth)}
            onClick={handleUploadsPopoverOpen}
          >
            <DriveFolderUploadIcon />
            Uploads
          </Button>
        </Box>
      </Box>
      <Box sx={styles.tabsWrapper}>
        <Tabs onChange={handleChangePath} value={params.nav} sx={styles.tabs}>
          <Tab label="Sitemaps" value={URL_MANAGEMENT_NAV.sitemaps} />
          <Tab label="URLs" value={URL_MANAGEMENT_NAV.urls} />
          <Tab label="Crawler" value={URL_MANAGEMENT_NAV.crawler} />
        </Tabs>
        <Button color="primary" variant="contained" sx={styles.rescrap} onClick={handleRescrapTab}>
          {getRescrapValue()}
        </Button>
      </Box>
      {handleStepRender()}
      <UrlManagementPopover
        width={200}
        onClose={handleUrlManagementPopoverClose}
        anchorElement={urlManagementAnchor}
        handleUpdatePage={handleUpdatePage}
      />
      <UploadPopover
        width={uploadsBtnWidth}
        onClose={handleUploadsPopoverClose}
        anchorElement={uploadsAnchor}
        handleAddSourceModalOpen={handleAddSourceModalOpen}
      />
      <AddModal onClose={handleAddSourceModalClose} open={isAddSourceModalOpen} />
    </>
  );
}
