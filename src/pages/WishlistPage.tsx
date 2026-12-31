import PageSection from '../components/layout/PageSection';
import WishlistContainer from '../containers/WishlistContainer';

export default function WishlistPage() {
  return (
    <PageSection title="내가 찜한 책">
      <WishlistContainer />
    </PageSection>
  );
}
