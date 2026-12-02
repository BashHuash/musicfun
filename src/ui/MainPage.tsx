import { Header } from "./Header.tsx";
import { SidebarMenu } from "./SidebarMenu.tsx";
import { PageTitle } from "./PageTitle.tsx";
import { TracksList } from "./TracksList.tsx";
import { TrackDetail } from "./TrackDetail.tsx";
import { Footer } from "./Footer.tsx";
import { useSelectedTrack } from "../bll/useSelectedTrack.tsx";

export function MainPage() {
    const { selectedTrackId, setSelectedTrackId } = useSelectedTrack()

    const handleTrackSelect = ( trackId: null | string ): void => {
        setSelectedTrackId( trackId )
    }

    return <div>
        <Header/>
        <SidebarMenu/>
        <PageTitle/>
        <div style={ { display: "flex", justifyContent: "space-between" } }>
            <TracksList selectedTrackId={ selectedTrackId } onTrackSelected={ handleTrackSelect }/>
            <TrackDetail selectedTrackId={ selectedTrackId }/>
        </div>
        <Footer/>
    </div>
}