import React from 'react';
import loadable from '@loadable/component';

import { bool, object } from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';

import { camelize } from '../../util/string';
import { propTypes } from '../../util/types';

import SectionCategoryCards from '../PageBuilder/SectionBuilder/SectionCategoryCards/SectionCategoryCards';
import SectionFeatureHighlight from '../PageBuilder/SectionBuilder/SectionFeatureHighlight/SectionFeatureHighlight';
import SectionHeroCustom from '../PageBuilder/SectionBuilder/SectionHeroCustom/SectionHeroCustom';

import FallbackPage from './FallbackPage';
import { ASSET_NAME } from './LandingPage.duck';

const PageBuilder = loadable(() =>
  import(/* webpackChunkName: "PageBuilder" */ '../PageBuilder/PageBuilder')
);

export const LandingPageComponent = props => {
  const { pageAssetsData, inProgress, error } = props;

  const originalData = pageAssetsData?.[camelize(ASSET_NAME)]?.data;

  const modifiedData = originalData
    ? {
        ...originalData,
        sections: [
          { sectionType: 'heroCustom', sectionId: 'hero-custom' },
          { sectionType: 'categoryCards', sectionId: 'browse-categories' },
          { sectionType: 'featureHighlight', sectionId: 'feature-highlight' },
          ...(originalData.sections?.slice(1) || []),
        ],
      }
    : null;

  return (
    <PageBuilder
      pageAssetsData={modifiedData}
      inProgress={inProgress}
      error={error}
      fallbackPage={<FallbackPage error={error} />}
      options={{
        sectionComponents: {
          heroCustom: { component: SectionHeroCustom },
          categoryCards: { component: SectionCategoryCards },
          featureHighlight: { component: SectionFeatureHighlight },
        },
      }}
    />
  );
};

LandingPageComponent.propTypes = {
  pageAssetsData: object,
  inProgress: bool,
  error: propTypes.error,
};

const mapStateToProps = state => {
  const { pageAssetsData, inProgress, error } = state.hostedAssets || {};
  return { pageAssetsData, inProgress, error };
};

const LandingPage = compose(connect(mapStateToProps))(LandingPageComponent);

export default LandingPage;