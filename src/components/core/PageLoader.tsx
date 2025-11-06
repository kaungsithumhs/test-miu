import React, { type JSX, Suspense } from "react";

export default function PageLoader<P extends JSX.IntrinsicAttributes>(
  Component: React.ComponentType<P>
) {
  return function WrappedComponent(props: P) {
    return (
      <Suspense fallback={<div>loading...</div>}>
        <Component {...(props as P)} />
      </Suspense>
    );
  };
}
