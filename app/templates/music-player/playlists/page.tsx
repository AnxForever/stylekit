import { TemplateChrome } from "../_components/template-chrome";
import { PlaylistsView } from "../_components/playlists-view";

export const metadata = {
  title: "Playlists — Music Player",
  description: "Select a playlist and preview the tracks inside it.",
};

export default function PlaylistsPage() {
  return (
    <TemplateChrome active="playlists">
      <PlaylistsView />
    </TemplateChrome>
  );
}
