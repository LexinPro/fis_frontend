import { useEffect, useState } from "react";

const RuleTable = ({ configData }) => {
    const [headers, setHeaders] = useState(null);
    const [rules, setRules] = useState(null);

    useEffect(() => {
        console.log(configData)
        if (configData && configData?.rules?.length !== 0) {
            const rules = (() => {
                const varsOrder = Object.keys(configData.variables.input || {});

                const termIndex = {};
                varsOrder.forEach(v => {
                    const termsObj = configData.variables.input[v]?.terms || {};
                    termIndex[v] = Object.keys(termsObj).reduce((m, t, i) => {
                    m[t] = i;
                    return m;
                    }, {});
                });

                const ruleKey = (rule) => varsOrder.map(v => {
                    const ant = (rule?.antecedent || []).find(a => a.variable === v);
                    const term = ant?.term;
                    const idx = termIndex[v]?.[term];
                    return (idx === undefined ? Number.POSITIVE_INFINITY : idx);
                });

                const cmp = (rA, rB) => {
                    const kA = ruleKey(rA);
                    const kB = ruleKey(rB);
                    for (let i = 0; i < kA.length; i++) {
                    if (kA[i] < kB[i]) return -1;
                    if (kA[i] > kB[i]) return 1;
                    }
                    return 0;
                };

                return [...(configData.rules || [])].sort(cmp);
                })();

            setRules(rules);
            const headers = {
                input: rules[0]?.antecedent.map(a => configData.variables.input[a.variable].second_name),
                output: rules[0]?.consequent.map(a => configData.variables.output[a.variable].second_name)
            }
            setHeaders(headers);
        }
    }, [configData])

    if (!headers) {
        return (<div></div>)
    }

    return (
        <table style={{
            fontFamily: 'Sansation',
            borderCollapse: 'collapse',
        }}>
            <thead>
                <tr style={{
                    backgroundColor: "#2563EB",
                    color: "#FFFFFF",
                }}>
                    <th style={{
                        width: "40px",
                        borderRadius: "10px 0 0 0"
                    }}>
                        №
                    </th>
                    {headers.input.map((header, index) => (
                        <th style={{
                            width: `max(calc((100% - 40px)/${(headers.input.length + headers.output.length)}))`,
                            padding: "10px 0",
                        }}> 
                            {header}
                        </th>
                    ))}
                    {headers.output.map((header, index) => (
                        <th style={{
                            width: `max(calc((100% - 40px)/${(headers.input.length + headers.output.length)})`,
                            padding: "10px 0",
                            borderRadius: `${index === headers.output.length - 1 ? "0 10px 0 0" : ""}`
                        }}>
                            {header}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {rules.map((rule, row) => (
                    <tr style={{
                        borderTop: "2px solid #ECF3FF",
                        padding: "5px 0"
                    }}>
                        <td style={{
                            borderRight: "2px solid #ECF3FF",
                            textAlign: "center",
                            padding: "7px 0px 7px 0px"
                        }}>
                            {row+1}
                        </td>
                        {rule?.antecedent.map(variable => (
                            <td style={{
                                padding: "7px 0",
                                textAlign: "center"
                            }}>
                                {configData.variables.input[variable.variable].terms[variable.term].second_name}
                            </td>
                        ))}
                        {rule?.consequent.map((variable, index) => (
                            <td style={{
                                padding: "7px 0",
                                borderLeft: (index === 0) ? "2px solid #ECF3FF" : "",
                                textAlign: "center"
                            }}>
                                {configData.variables.output[variable.variable].terms[variable.term].second_name}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    )
}


export default RuleTable;