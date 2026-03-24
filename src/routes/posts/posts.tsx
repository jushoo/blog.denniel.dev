import { RouteSectionProps } from "@solidjs/router";

export default function PostsLayout(props: RouteSectionProps) {
  return <div class="max-w-2xl">
    {props.children}
  </div>
}
