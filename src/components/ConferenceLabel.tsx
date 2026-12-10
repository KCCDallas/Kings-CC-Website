import React from 'react'
import type { JSX } from 'react/jsx-runtime'



    
// Component

        function ConferenceLabel({
          id,
          label
        }: {
          id: string;
          label: string;
        }) {
          return (
            <p className={"wGxoBM"} id={id} tabIndex={"-1"}>
              {label}
            </p>
          )
        }
    

export default ConferenceLabel
